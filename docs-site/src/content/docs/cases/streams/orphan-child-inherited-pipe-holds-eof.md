---
title: "An orphan child can keep a runner waiting for pipe EOF"
description: "OBSERVED: a macOS CI job timed out after 30 minutes and cleaned up one orphaned Bun process. The PR attributes the hang to an orphaned fake server holding the worker stdout pipe open; that specific causal link is…"
fp: {"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@832c07d1fd97600c631d4987a2a2601163102119"],"failure":"hard-error","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-inherited-pipe-writer","label":"inherited pipe writer"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/1035","label":"lidge-jun/opencodex#1035"},{"url":"https://github.com/lidge-jun/opencodex/commit/832c07d1fd97600c631d4987a2a2601163102119","label":"lidge-jun/opencodex@832c07d1fd"},{"url":"https://github.com/lidge-jun/opencodex/blob/832c07d1fd97600c631d4987a2a2601163102119/tests/fake-codex-server.ts#L319-L333","label":"lidge-jun/opencodex: tests/fake-codex-server.ts"},{"url":"https://github.com/goat-si/goat/commit/7dab3229e82837b673414c379d4add815ffa09b6","label":"goat-si/goat@7dab3229e8"}],"summary":"OBSERVED: a macOS CI job timed out after 30 minutes and cleaned up one orphaned Bun process. The PR attributes the hang to an orphaned fake server holding the worker stdout pipe open; that specific causal link is…","fixAnchor":"workaround","src":"cases/macos/streams/orphan-child-inherited-pipe-holds-eof.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","title":"A scheduled service can miss health deadlines at the default priority","os":["windows"]},{"id":"bun-spawnsync-timeout-hang","category":"processes","title":"Bun spawnSync can spin beyond its own timeout","os":["macos","linux"]},{"id":"macos-lsof-removable-volume-stall","category":"env-paths","title":"macOS lsof can stall during removable volume activity","os":["macos"]},{"id":"electron-execpath-child-launches-gui-app","category":"processes","title":"process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node","os":["macos"]}]}
---

## Symptom

OBSERVED: a macOS CI job timed out after 30 minutes and cleaned up one orphaned Bun process. The PR attributes the hang to an orphaned fake server holding the worker stdout pipe open; that specific causal link is INFERRED.

## Repro

Not run: start a worker with piped stdout, have it spawn a child inheriting stdout, then terminate the worker while the child remains alive. A reader waiting for EOF remains blocked until the child closes its copy.


```sh
time sh -c 'sleep 3 &' | cat
```

## Cause

INFERRED: EOF requires every writer of the pipe to close; worker exit alone does not close a descendant’s inherited descriptor.

## Workaround

The fake uses a parent-death watchdog to exit when its spawner disappears. Account for PID reuse and permissions if adapting a PID-based check.

## Sources

- [lidge-jun/opencodex#1035](https://github.com/lidge-jun/opencodex/pull/1035)
- [lidge-jun/opencodex@832c07d1fd](https://github.com/lidge-jun/opencodex/commit/832c07d1fd97600c631d4987a2a2601163102119)
- [lidge-jun/opencodex: tests/fake-codex-server.ts](https://github.com/lidge-jun/opencodex/blob/832c07d1fd97600c631d4987a2a2601163102119/tests/fake-codex-server.ts#L319-L333)
- [goat-si/goat@7dab3229e8](https://github.com/goat-si/goat/commit/7dab3229e82837b673414c379d4add815ffa09b6)
