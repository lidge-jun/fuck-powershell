---
title: "macOS lsof can stall during removable volume activity"
description: "OBSERVED: the cited change reports that during USB writes a macOS lsof socket-owner lookup stalled on filesystem metadata and exceeded a two-second tunnel-owner deadline, producing a 503 response."
fp: {"id":"macos-lsof-removable-volume-stall","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex#9319"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-lsof-filesystem-stall","label":"lsof filesystem stall"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/9319","label":"lidge-jun/opencodex#9319"},{"url":"https://github.com/lidge-jun/opencodex/commit/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7","label":"lidge-jun/opencodex@85b9c58e33"},{"url":"https://github.com/lidge-jun/opencodex/blob/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7/src/server/port-reclaim.ts#L450-L459","label":"lidge-jun/opencodex: src/server/port-reclaim.ts"},{"url":"https://github.com/lidge-jun/opencodex/issues/9272","label":"lidge-jun/opencodex#9272"}],"summary":"OBSERVED: the cited change reports that during USB writes a macOS lsof socket-owner lookup stalled on filesystem metadata and exceeded a two-second tunnel-owner deadline, producing a 503 response.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-lsof-removable-volume-stall.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","title":"A scheduled service can miss health deadlines at the default priority","os":["windows"]},{"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","title":"An orphan child can keep a runner waiting for pipe EOF","os":["macos"]},{"id":"bun-spawnsync-timeout-hang","category":"processes","title":"Bun spawnSync can spin beyond its own timeout","os":["macos","linux"]},{"id":"electron-execpath-child-launches-gui-app","category":"processes","title":"process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node","os":["macos"]}]}
---

## Symptom

OBSERVED: the cited change reports that during USB writes a macOS `lsof` socket-owner lookup stalled on filesystem metadata and exceeded a two-second tunnel-owner deadline, producing a 503 response.

## Repro

Run a bounded `lsof` socket-owner lookup while a removable volume is busy with writes. The recorded incident does not establish that all volumes or invocations stall. This sketch was not run here.

## Cause

The source attributes the delay to filesystem metadata access by `lsof` while the volume is busy. The precise filesystem and operating-system internals are not established.

## Workaround

For this specific loopback TCP ownership check, the application switched to a bounded `netstat -anv -p tcp` lookup and validates the table and owner. Treat missing or unrecognized output as an unknown lookup, not proof that a socket has no owner.

## Sources

- [lidge-jun/opencodex#9319](https://github.com/lidge-jun/opencodex/pull/9319)
- [lidge-jun/opencodex@85b9c58e33](https://github.com/lidge-jun/opencodex/commit/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7)
- [lidge-jun/opencodex: src/server/port-reclaim.ts](https://github.com/lidge-jun/opencodex/blob/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7/src/server/port-reclaim.ts#L450-L459)
- [lidge-jun/opencodex#9272](https://github.com/lidge-jun/opencodex/issues/9272)
