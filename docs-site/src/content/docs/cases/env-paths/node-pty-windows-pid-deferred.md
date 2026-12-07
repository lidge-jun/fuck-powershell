---
title: "Windows node-pty can return before the child PID is ready"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "node pty windows pid deferred"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#node-pty-windows-deferred-pid">node-pty-windows-deferred-pid</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">node pty windows deferred pid</span></div></div>

## Symptom

A terminal manager that expects a positive PID immediately after node-pty spawn can fail to start its Windows terminal. OBSERVED: the cited commit is titled "restore Windows terminal startup after node-pty upgrade". Its test models a process initially reporting PID 0 and checks that startup waits until a positive PID is available, without requiring terminal output. The test uses a mock, not a native Windows process.

## Repro

Candidate experiment on Windows with Node and node-pty 1.2.0-beta.15, in a scratch directory after `npm install node-pty@1.2.0-beta.15`:

```js
const pty = require('node-pty');
const p = pty.spawn('powershell.exe', ['-NoLogo'], { cols: 80, rows: 24, cwd: process.cwd(), env: process.env });
console.log('immediate PID:', p.pid);
p.onData(() => console.log('PID on output:', p.pid));
p.onExit(e => console.log('exit:', e.exitCode));
setTimeout(() => p.write('Write-Output ready; exit\r'), 1000);
```

Compare the immediate PID with the PID when the shell emits output. This sketch records the timing; it is not a confirmed reproduction, and output is not a reliable readiness signal for a quiet shell.

## Cause

OBSERVED: the adapter comments say node-pty defers Windows process creation to avoid blocking on named pipes and that this version's public API has no readiness event. Its private `ready_datapipe` handler sets the PID before the adapter's listener runs. INFERRED: a caller treating the returned object as proof of a ready child can consume a placeholder PID.

## Workaround

Wait for an appropriate readiness signal and a positive integer PID, handling exit, errors, cancellation and a bounded startup deadline. Preserve an exit that occurs during the handoff. The cited fix listens to the private socket event; that depends on node-pty internals and must be checked against the installed version. Do not rely solely on first output: a valid shell can remain quiet.

## Verification note

No Windows reproduction was run this round. The test uses a simulated node-pty object; actual initial PID values and timing need verification on the target Windows and Node versions.

## Refs

- <https://github.com/goat-si/goat/commit/b528a701102f95089544596856a3f208f4404613>
- <https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.ts#L86-L144>
- <https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.test.ts#L48-L97>
