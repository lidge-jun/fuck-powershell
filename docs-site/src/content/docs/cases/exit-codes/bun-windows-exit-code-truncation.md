---
title: "Bun on Windows can report a truncated sc.exe exit status"
description: "exit-codes landmine — misleading-error (both)"
sidebar:
  label: "bun windows exit code truncation"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#bun-windows-exit-code-truncation">bun-windows-exit-code-truncation</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">bun, windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">EXIT CODE LEAK</span></div><div class="row"><span class="k">Mechanism</span><span class="v">bun windows exit code truncation</span></div></div>

## Symptom

OBSERVED: issue 216 reports that on Windows 11 with Bun 1.3.14, querying a nonexistent service returned `e.status = 36` to `execFileSync`, while sc.exe printed error 1060. On a Portuguese host the output used `FALHA`, so an English-only `FAILED 1060` check also failed. The application consequently treated the service state as unknown and blocked installation. PR 219's tests inject status 36 and localized strings; they do not launch sc.exe.

## Repro

On Windows, create a new temporary folder and save the following as `probe.cjs`. With Bun 1.3.14, run `bun probe.cjs`; choose a service name confirmed absent. Compare the reported `status` with the code in the captured output. Repeat with Node as a control. No service is created or modified.

```js
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const sc = join(process.env.SystemRoot, 'System32', 'sc.exe');
try {
  execFileSync(sc, ['query', 'fpx_nonexistent_probe_932741'], { encoding: 'utf8' });
  console.log('service exists; choose another name');
} catch (e) {
  console.log('status:', e.status);
  console.log('stdout:', e.stdout);
  console.log('stderr:', e.stderr);
}
```

## Cause

OBSERVED: the report attributes 1060 becoming 36 to eight-bit truncation, and the fix retains the full-status check while examining both output streams. INFERRED: 36 equals 1060 modulo 256, consistent with lost high bits; this single reported result does not prove all Windows exit statuses or Bun versions behave this way. Unlike `$?` versus `$LASTEXITCODE`, the suspect value is already the runtime's child status.

## Workaround

For this sc.exe query, inspect both captured output streams for a standalone `1060` as the fix does, alongside a full status of 1060. Avoid using the wrapper error message, which can contain unrelated numbers, or treating bare status 36 as proof of absence: other failures can share that value. Treat ambiguous results as unknown. Output formats and localization still require validation on target hosts.

## Verification note

No Windows reproduction was run for this draft. Issue 216 includes a reported standalone transcript; the committed tests simulate the status and output. The proposed control and scope beyond the reported Bun version remain unverified here. PowerShell version was not identified; the issue concerns Bun's child-process interface.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/6a4e9ce1136c9e8f802c6391e01c1885a13205a4>
- <https://github.com/lidge-jun/opencodex/commit/58f70090d6cde4dd30af8f6deca8da87e3e68c40>
- <https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/src/lib/winsw.ts#L209-L236>
- <https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/tests/winsw.test.ts#L137-L155>
- <https://github.com/lidge-jun/opencodex/issues/216>
- <https://github.com/lidge-jun/opencodex/pull/219>
