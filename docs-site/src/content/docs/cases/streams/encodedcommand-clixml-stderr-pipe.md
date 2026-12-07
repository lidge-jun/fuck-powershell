---
title: "Nested PowerShell progress on stderr can break the caller's pipe"
description: "streams landmine — misleading-error (5.1)"
sidebar:
  label: "encodedcommand clixml stderr pipe"
---

<p class="case-eyebrow">streams · case</p>

<div class="case-badges"><span class="badge badge-version">5.1</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#nested-clixml-stderr">nested-clixml-stderr</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">powershell 51, windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">CLIXML ERROR STREAM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">nested clixml stderr</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">capture inner stderr</span></span></div></div>

## Symptom

OBSERVED: commit 7d6236a368 reports a Windows PowerShell caller redirecting a Node tool's stderr, with the tool passing through an inner `powershell.exe -EncodedCommand` progress stream. On a Windows 11 guest, the caller's stderr file contained `Cannot process the XML from the Error stream` and the tool's main thread was blocked in `ntdll!ZwWriteFile` on its stderr pipe. The commit attributes the hang to the caller failing to parse serialized objects and no longer draining the pipe. The measured inner progress output was 2.4 KB; the commit does not establish a universal byte threshold.

## Repro

The incident above was observed on 2026-11-03; the standalone probe below is an **unverified reduction**, not the recorded incident or a demonstrated hang. On Windows with Node and Windows PowerShell 5.1, save this as `nested.js`:

```js
const { spawnSync } = require('node:child_process');
const script = "Write-Progress -Activity probe -Status running; 'done'";
const encoded = Buffer.from(script, 'utf16le').toString('base64');
const child = spawnSync('powershell.exe',
  ['-NoProfile', '-NonInteractive', '-EncodedCommand', encoded],
  { stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8', timeout: 10000 });
if (child.error) throw child.error;
if (child.status !== 0) throw new Error(`inner exit: ${child.status}`);
process.stdout.write(child.stdout);
```

From Windows PowerShell 5.1 run `node nested.js 2> nested.err` and inspect `nested.err`. This probes the nested stderr boundary; it does not by itself establish that the parser stops draining or that a later write blocks. The cited regression test instead checks that the fixed wrapper does not leak `CLIXML` to its own stderr.

## Cause

The commit reports that the encoded inner PowerShell command emits progress as CLIXML on stderr. Forwarding that output through the Node process to a redirecting Windows PowerShell caller exposed serialized data to the outer caller's error-stream handling. The observed XML error and blocked write support the commit's account of a parser failure followed by an undrained, full pipe. INFERRED: the exact CLIXML framing and subsequent write volume determine whether a reduced example also triggers the hang; this has not been independently established here.

This differs from `native-stderr-errorrecord`, where ordinary native stderr is wrapped as error records, and from `out-string-multiplies-stderr`, where formatting those records expands log output.

## Workaround

Capture the inner process's stderr separately rather than forwarding its bytes into the outer PowerShell caller's stderr. The fix uses Node `execFileSync` with `stdio: ['ignore', 'pipe', 'pipe']` and a timeout, while parsing stdout separately. Preserve and surface useful diagnostics on failure; account for capture buffer limits or use asynchronous draining for large output. The regression test exercises the capture boundary, not the entire original hang.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/7d6236a368f0dd92b72ee0a9f508e6ecd2323162>
- <https://github.com/LilMGenius/show-me-the-env/blob/7d6236a368f0dd92b72ee0a9f508e6ecd2323162/src/platform/windows-path.mjs#L51-L63>
- <https://github.com/LilMGenius/show-me-the-env/blob/7d6236a368f0dd92b72ee0a9f508e6ecd2323162/test/windows-path-stderr.test.mjs#L9-L20>
