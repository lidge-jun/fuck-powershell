---
title: "A Bun child keeps a Windows listener alive after the parent stops"
description: "A replacement server cannot bind the old listener port even after its Bun parent has exited. OBSERVED: issue #733 reports a Windows 11 incident where the tray remained alive, the dead proxy's port still showed…"
fp: {"id":"bun-windows-child-inherits-listener","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-eaddrinuse","label":"eaddrinuse"}],"mechanisms":[{"id":"mechanism-bun-inherited-listener-handle","label":"bun inherited listener handle"}],"fixes":[{"id":"workaround-isolate-windows-child-launch","label":"isolate windows child launch"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/733","label":"lidge-jun/opencodex#733"},{"url":"https://github.com/lidge-jun/opencodex/pull/752","label":"lidge-jun/opencodex#752"},{"url":"https://github.com/lidge-jun/opencodex/commit/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3","label":"lidge-jun/opencodex@256ed1a902"},{"url":"https://github.com/lidge-jun/opencodex/blob/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3/tests/windows-tray.test.ts#L217-L255","label":"lidge-jun/opencodex: tests/windows-tray.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3/src/tray/windows.ts#L417-L453","label":"lidge-jun/opencodex: src/tray/windows.ts"}],"summary":"A replacement server cannot bind the old listener port even after its Bun parent has exited. OBSERVED: issue #733 reports a Windows 11 incident where the tray remained alive, the dead proxy's port still showed…","fixAnchor":"workaround","src":"cases/windows/env-paths/bun-windows-child-inherits-listener.md","related":[{"id":"tcp-tcb-survives-listener","category":"env-paths","title":"the port is still busy after your server exited, because Windows keeps TCP state the dead socket left behind and SO_REUSEADDR does not clear it","os":["windows"]}]}
---

## Symptom

A replacement server cannot bind the old listener port even after its Bun parent has exited. OBSERVED: issue #733 reports a Windows 11 incident where the tray remained alive, the dead proxy's port still showed LISTENING, and stopping the tray released it immediately. The reporter reproduced this with Bun 1.3.14 and 1.4.0-canary.1; these are reported observations, not a claim about all Bun versions.

## Repro

In a new temporary directory on Windows with an affected Bun version, save as `listener.ts` and run `bun listener.ts`:

```typescript
import { spawn } from "node:child_process";
const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response("ok") });
const child = spawn(process.execPath, ["-e", "setTimeout(() => {}, 30000)"],
  { detached: true, stdio: "ignore", windowsHide: true });
child.unref();
console.log(`port=${server.port} child=${child.pid}`);
await server.stop(true);
process.exit(0);
```

After the parent exits, try binding the printed port, for example with `bun -e "Bun.serve({hostname:'127.0.0.1',port:PORT,fetch:()=>new Response('ok')})"` after replacing PORT with the printed number. On the reported versions the bind fails while the child is alive; retry after its 30-second timer ends. As a control remove the spawn and unref lines, change the log line to `` console.log(`port=${server.port}`) ``, and repeat. The child exits on its own; stop any successfully bound test server and remove the temporary directory.

## Cause

The issue attributes the remaining listener to an inheritable socket handle passed along the Bun child process lineage. INFERRED: closing the parent's handle does not release the underlying listener while a descendant retains another handle. This is distinct from a handle-free TCP TIME_WAIT row and from a child that should have been killed but accidentally survived: the tray is intended to outlive the server. The report's `netstat` attribution to the dead binder PID is not proof that PID is still alive.

## Workaround

Prevent the unrelated long-lived child from inheriting the listener; check handle inheritance in the runtime and launch path. PR #752 uses a short PowerShell `ProcessStartInfo` broker with `UseShellExecute=true` for its tray host, and its Windows test checks that the port rebinds while that host remains alive. This is a project-specific mitigation, not a guarantee for every shell or policy environment. Alternatively close the listener before spawning a child if application sequencing permits, and verify rebinding.

## Verification note

The issue and PR report Windows runs; this draft's standalone repro was not run on Windows. The PR remains a draft and its exact runtime scope requires independent verification.

## Sources

- [lidge-jun/opencodex#733](https://github.com/lidge-jun/opencodex/issues/733)
- [lidge-jun/opencodex#752](https://github.com/lidge-jun/opencodex/pull/752)
- [lidge-jun/opencodex@256ed1a902](https://github.com/lidge-jun/opencodex/commit/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3)
- [lidge-jun/opencodex: tests/windows-tray.test.ts](https://github.com/lidge-jun/opencodex/blob/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3/tests/windows-tray.test.ts#L217-L255)
- [lidge-jun/opencodex: src/tray/windows.ts](https://github.com/lidge-jun/opencodex/blob/256ed1a90272e6ef060f0d5d6a37c7739ed77ef3/src/tray/windows.ts#L417-L453)
