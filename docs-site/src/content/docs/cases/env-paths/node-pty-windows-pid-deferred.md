---
title: "Windows node-pty can return before the child PID is ready"
description: "A terminal manager that expects a positive PID immediately after node-pty spawn can fail to start its Windows terminal. OBSERVED: the cited commit is titled \"restore Windows terminal startup after node-pty upgrade\". Its…"
fp: {"id":"node-pty-windows-pid-deferred","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-node-pty-windows-deferred-pid","label":"node pty windows deferred pid"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/b528a701102f95089544596856a3f208f4404613","label":"goat-si/goat@b528a70110"},{"url":"https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.ts#L86-L144","label":"goat-si/goat: apps/server/src/terminal/NodePtyAdapter.ts"},{"url":"https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.test.ts#L48-L97","label":"goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts"}],"summary":"A terminal manager that expects a positive PID immediately after node-pty spawn can fail to start its Windows terminal. OBSERVED: the cited commit is titled \"restore Windows terminal startup after node-pty upgrade\". Its…","fixAnchor":"workaround","src":"cases/windows/env-paths/node-pty-windows-pid-deferred.md","related":[]}
---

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

## Sources

- [goat-si/goat@b528a70110](https://github.com/goat-si/goat/commit/b528a701102f95089544596856a3f208f4404613)
- [goat-si/goat: apps/server/src/terminal/NodePtyAdapter.ts](https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.ts#L86-L144)
- [goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts](https://github.com/goat-si/goat/blob/b528a701102f95089544596856a3f208f4404613/apps/server/src/terminal/NodePtyAdapter.test.ts#L48-L97)
