---
title: "A cold PowerShell module discovery can exhaust an ACL inspection timeout"
description: "ci-agents landmine — hard-error (5.1)"
sidebar:
  label: "powershell cold module autoload timeout"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">5.1</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#cold-module-autoload-discovery">cold-module-autoload-discovery</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">powershell 51, windows, actions runner</span></div><div class="row"><span class="k">Fails as</span><span class="v">PROCESS TIMEOUT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">cold module autoload discovery</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">dotnet acl read</span></span></div></div>

## Symptom

OBSERVED: the OpenCodex source comment reports that its pairing CLI timed out at
30 seconds on hosted Windows runners. It attributes the delay to Windows
PowerShell 5.1 resolving `Get-Acl` with a fresh or redirected `LOCALAPPDATA`,
which it says caused a module analysis cache rebuild and scan of module paths.
The comment is the report; it is not a recorded timing trace isolating discovery.
The test added in the same commit checks script contents, not execution time.

## Repro

On Windows with Node installed, save this as `probe.js` and run `node probe.js`.
It uses a fresh temporary `LOCALAPPDATA` for both new Windows PowerShell 5.1
processes and times the ACL command. Run on a machine with a populated
`PSModulePath`; cold discovery cost depends on the machine and modules. A timeout
or a faster second run is not guaranteed, and the reported 30-second incident
used the application's workload rather than this probe.

```js
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const local = mkdtempSync(join(tmpdir(), 'ps-acl-cache-'));
const exe = join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
try {
  for (const run of ['first', 'second']) {
    const start = Date.now();
    const result = spawnSync(exe, ['-NoProfile', '-NonInteractive', '-Command',
      'Get-Acl -LiteralPath $env:SystemRoot | Out-Null'],
      { env: { ...process.env, LOCALAPPDATA: local }, timeout: 30000, encoding: 'utf8' });
    console.log(run, Date.now() - start, 'ms', 'status:', result.status,
      'error:', result.error?.message, 'stderr:', result.stderr);
  }
} finally { rmSync(local, { recursive: true, force: true }); }
```

The elapsed time includes process startup and the ACL operation; compare it with
an instrumented control before attributing a slow run to discovery. The probe
does not establish that a particular cache was rebuilt.

## Cause

INFERRED from the incident report: an otherwise ordinary ACL read can incur
module command discovery before doing its useful work, and a fixed process
budget includes that delay. Redirecting a profile cache and a large or slow
module inventory can make first-use behavior differ from a warm invocation.
The commit does not provide a trace proving how much time was spent in cache
rebuilding, so neither a universal 30-second cost nor a guaranteed cold/warm
ratio follows from it.

## Workaround

For this specific ACL inspection on Windows PowerShell 5.1, the change reads
owner, group and access sections directly using .NET instead of resolving
`Get-Acl`:

```powershell
$sections = [System.Security.AccessControl.AccessControlSections]'Owner,Group,Access'
$acl = [System.Security.AccessControl.DirectorySecurity]::new($env:SystemRoot, $sections)
$acl.GetSecurityDescriptorBinaryForm()
```

Use `FileSecurity` for a file and `DirectorySecurity` for a directory, and
preserve the application's ACL policy and error handling. Where cmdlets are
needed, measure cold execution on the target runner and allow a realistic
bounded deadline; distinguish the inner process deadline from an outer test
timeout.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/7a8a10713ae4dc0a23d8384e456f127ca712ea15>
- <https://github.com/lidge-jun/opencodex/blob/7a8a10713ae4dc0a23d8384e456f127ca712ea15/src/lib/windows-owner-acl.ts#L21-L26>
- <https://github.com/lidge-jun/opencodex/blob/7a8a10713ae4dc0a23d8384e456f127ca712ea15/src/lib/windows-owner-acl.ts#L43-L48>
- <https://github.com/lidge-jun/opencodex/blob/7a8a10713ae4dc0a23d8384e456f127ca712ea15/tests/gui/gui-pair-delivery.test.ts#L584-L596>
