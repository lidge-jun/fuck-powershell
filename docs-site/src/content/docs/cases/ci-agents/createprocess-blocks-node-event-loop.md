---
title: "A slow Windows process launch can stall the Node event loop"
description: "OBSERVED in the source: the author states that Windows process creation runs on the calling thread and that antivirus or a busy disk can hold it for seconds. The integration test checks that a child launched through the…"
fp: {"id":"createprocess-blocks-node-event-loop","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-spawn-caller-block","label":"windows spawn caller block"}],"fixes":[{"id":"workaround-spawn-worker-thread","label":"spawn worker thread"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/e78a836ed2691857c25683b1d867a4c9b79e8c47","label":"goat-si/goat@e78a836ed2"},{"url":"https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.ts#L13-L16","label":"goat-si/goat: apps/server/src/process/SpawnWorker.ts"},{"url":"https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.ts#L81-L122","label":"goat-si/goat: apps/server/src/process/SpawnWorker.ts"},{"url":"https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.integration.test.ts#L11-L28","label":"goat-si/goat: apps/server/src/process/SpawnWorker.integration.test.ts"}],"summary":"OBSERVED in the source: the author states that Windows process creation runs on the calling thread and that antivirus or a busy disk can hold it for seconds. The integration test checks that a child launched through the…","fixAnchor":"workaround","src":"cases/windows/ci-agents/createprocess-blocks-node-event-loop.md","related":[]}
---

## Symptom

OBSERVED in the source: the author states that Windows process creation runs on the calling thread and that antivirus or a busy disk can hold it for seconds. The integration test checks that a child launched through the worker has no `ProcessWrap` on the server thread. It does not measure a stall or establish that Windows was used for the test, whose platform is injected.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

This is a diagnostic sketch, not a guaranteed reproduction. On Windows with Node, save the following as `spawn-timing.js` and run `node spawn-timing.js`:

```js
const { spawn } = require('node:child_process');
let last = performance.now();
const timer = setInterval(() => {
  const now = performance.now();
  console.log('timer gap ms', Math.round(now - last));
  last = now;
}, 100);
let count = 0;
function launch() {
  const start = performance.now();
  const child = spawn(process.execPath, ['-e', ''], { stdio: 'ignore' });
  console.log('spawn return ms', Math.round(performance.now() - start));
  child.on('error', console.error);
  if (++count < 30) setTimeout(launch, 50);
  else setTimeout(() => clearInterval(timer), 500);
}
launch();
```

Compare timer gaps and spawn return times on the affected system with a worker-thread implementation. A long gap by itself does not identify the cause; the slow launch conditions may not occur during this run.

## Cause

INFERRED from the source comment and the worker-based change: asynchronous child lifetime and output do not imply that the process creation call returns immediately. If a call on the event-loop thread is slow, callbacks on that thread wait until it returns. Other platforms can also stall process launch; the cited change does not establish that this is Windows-exclusive or that antivirus caused any particular incident.

## Workaround

Move process creation to a Node worker thread and relay child lifecycle, streams, errors and termination to the main thread. Bound worker capacity and handle shutdown and spawn errors explicitly. GOAT's implementation also serializes Windows worker spawns to address inheritable-handle races; moving the call alone does not settle those lifecycle and concurrency details.

## Verification note

No Windows reproduction or timing was run in this drafting round. The cited source asserts the mechanism; the test checks handle ownership, not responsiveness under a slow CreateProcess call.

## Sources

- [goat-si/goat@e78a836ed2](https://github.com/goat-si/goat/commit/e78a836ed2691857c25683b1d867a4c9b79e8c47)
- [goat-si/goat: apps/server/src/process/SpawnWorker.ts](https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.ts#L13-L16)
- [goat-si/goat: apps/server/src/process/SpawnWorker.ts](https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.ts#L81-L122)
- [goat-si/goat: apps/server/src/process/SpawnWorker.integration.test.ts](https://github.com/goat-si/goat/blob/e78a836ed2691857c25683b1d867a4c9b79e8c47/apps/server/src/process/SpawnWorker.integration.test.ts#L11-L28)
