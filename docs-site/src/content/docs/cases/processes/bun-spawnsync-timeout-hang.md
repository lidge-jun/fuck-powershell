---
title: "Bun spawnSync can spin beyond its own timeout"
description: "OBSERVED: Bun 1.4.0 spawnSync hung beyond a 15-second timeout in Linux CI. A macOS arm64 fixture hung in 10 of 12 runs; the same fixture returned in 12 of 12 on Bun 1.4.3."
fp: {"id":"bun-spawnsync-timeout-hang","category":"processes","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos version-unrecorded arm64 · lidge-jun/opencodex@95bee2781f","linux version-unrecorded · lidge-jun/opencodex@95bee2781f"],"failure":"hard-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-bun-spawnsync-finalizer-poll-drift","label":"bun spawnsync finalizer poll drift"}],"fixes":[{"id":"workaround-native-process-deadline","label":"native process deadline"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e","label":"lidge-jun/opencodex@95bee2781f"},{"url":"https://github.com/lidge-jun/opencodex/blob/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e/devlog/_plan/261012_4956_spawnsync_exit_stall/000_plan.md#L3-L15","label":"lidge-jun/opencodex: devlog/_plan/261012_4956_spawnsync_exit_stall/000_plan.md"},{"url":"https://github.com/oven-sh/bun/issues/34069","label":"oven-sh/bun#34069"},{"url":"https://github.com/oven-sh/bun/pull/44581","label":"oven-sh/bun#44581"}],"summary":"OBSERVED: Bun 1.4.0 spawnSync hung beyond a 15-second timeout in Linux CI. A macOS arm64 fixture hung in 10 of 12 runs; the same fixture returned in 12 of 12 on Bun 1.4.3.","fixAnchor":"workaround","src":"cases/cross-platform/processes/bun-spawnsync-timeout-hang.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","title":"A scheduled service can miss health deadlines at the default priority","os":["windows"]},{"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","title":"An orphan child can keep a runner waiting for pipe EOF","os":["macos"]},{"id":"macos-lsof-removable-volume-stall","category":"env-paths","title":"macOS lsof can stall during removable volume activity","os":["macos"]},{"id":"electron-execpath-child-launches-gui-app","category":"processes","title":"process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node","os":["macos"]}]}
---

## Symptom

OBSERVED: Bun 1.4.0 `spawnSync` hung beyond a 15-second timeout in Linux CI. A macOS arm64 fixture hung in 10 of 12 runs; the same fixture returned in 12 of 12 on Bun 1.4.3.

## Repro

Run the cited commit's `tests/ci-workflows/test-runner-spawnsync-finalizer.test.ts` with Bun 1.4.0 and then 1.4.3. Its parent process bounds the child independently. Not rerun here.

## Cause

The cited upstream diagnosis identifies finalizers decrementing a cached private event-loop poll count while `spawnSync` waits; later child exits can be missed and the call can spin after its timeout. The Linux process was observed spinning with a zombie child; the counter itself was not observed in those dumps.

## Workaround

Upgrade the test runner to Bun 1.4.3, which includes upstream fix #44581 for #34069. When a separate deadline is required, use asynchronous spawn and an independent watchdog with a bounded reap; a timer in the blocked synchronous process cannot rescue it.

## Sources

- [lidge-jun/opencodex@95bee2781f](https://github.com/lidge-jun/opencodex/commit/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e)
- [lidge-jun/opencodex: devlog/_plan/261012_4956_spawnsync_exit_stall/000_plan.md](https://github.com/lidge-jun/opencodex/blob/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e/devlog/_plan/261012_4956_spawnsync_exit_stall/000_plan.md#L3-L15)
- [oven-sh/bun#34069](https://github.com/oven-sh/bun/issues/34069)
- [oven-sh/bun#44581](https://github.com/oven-sh/bun/pull/44581)
