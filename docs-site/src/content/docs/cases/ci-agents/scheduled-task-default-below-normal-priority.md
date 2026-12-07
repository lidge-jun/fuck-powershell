---
title: "A scheduled service can miss health deadlines at the default priority"
description: "A scheduled service stays alive but a health check times out during CPU contention, making the service appear offline. OBSERVED: issue #3634 reports 43 timeouts among 2,631 loopback probes at a 700 ms deadline while the…"
fp: {"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-scheduled-task-default-priority","label":"scheduled task default priority"}],"fixes":[{"id":"workaround-set-scheduled-task-priority","label":"set scheduled task priority"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/3634","label":"lidge-jun/opencodex#3634"},{"url":"https://github.com/lidge-jun/opencodex/pull/3638","label":"lidge-jun/opencodex#3638"},{"url":"https://github.com/lidge-jun/opencodex/commit/37b822b6d7b16098d15f3f0347f1d987c5d96cea","label":"lidge-jun/opencodex@37b822b6d7"},{"url":"https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/src/service.ts#L1924-L1932","label":"lidge-jun/opencodex: src/service.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/tests/service/service.test.ts#L2602-L2634","label":"lidge-jun/opencodex: tests/service/service.test.ts"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element","label":"learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element"}],"summary":"A scheduled service stays alive but a health check times out during CPU contention, making the service appear offline. OBSERVED: issue #3634 reports 43 timeouts among 2,631 loopback probes at a 700 ms deadline while the…","fixAnchor":"workaround","src":"cases/windows/ci-agents/scheduled-task-default-below-normal-priority.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","title":"An orphan child can keep a runner waiting for pipe EOF","os":["macos"]},{"id":"bun-spawnsync-timeout-hang","category":"processes","title":"Bun spawnSync can spin beyond its own timeout","os":["macos","linux"]},{"id":"macos-lsof-removable-volume-stall","category":"env-paths","title":"macOS lsof can stall during removable volume activity","os":["macos"]},{"id":"electron-execpath-child-launches-gui-app","category":"processes","title":"process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node","os":["macos"]}]}
---

## Symptom

A scheduled service stays alive but a health check times out during CPU contention, making the service appear offline. OBSERVED: issue #3634 reports 43 timeouts among 2,631 loopback probes at a 700 ms deadline while the process identity stayed unchanged. Its task used priority 7 and the Bun process ran BelowNormal. This is a load-dependent report, not a guarantee of failure.

## Repro

On Windows, inspect the settings of an existing task you own without changing it:

```powershell
Get-ScheduledTask -TaskName 'your-task-name' | Select-Object -ExpandProperty Settings | Select-Object Priority
```

A value of 7 maps to BelowNormal; an omitted XML priority also defaults to 7. The issue describes a disposable controlled experiment with two identical Bun HTTP servers, one Normal and one BelowNormal, pinned to the same core while a normal-priority CPU load ran. Poll both with the same 700 ms deadline, then swap their priorities and repeat. The report observed timeouts following BelowNormal in both runs; exact results depend on workload and host. Run helpers only from a new temporary directory and allow them to exit; avoid changing an existing service or persistent task for this comparison.

## Cause

Task Scheduler's documented default priority is 7; 4 maps to Normal. The affected project explicitly wrote 7 as well, so its observed incident does not by itself demonstrate omission. INFERRED: under contention, BelowNormal service work may get insufficient CPU time to meet a short health deadline, even though the process has not exited. Battery start conditions are a separate task setting.

## Workaround

For a latency-sensitive task, choose a suitable explicit priority, such as `<Priority>4</Priority>` in its task XML, and update the registered definition through the application's supported management path. Confirm the actual registered setting and resulting process priority. Do not assume changing a template updates an already registered task. Normal priority improves competition with ordinary work but does not guarantee a deadline; tune the health check and workload as appropriate. PR #3638 proposes migrating affected registrations and preserving already Normal or High settings.

## Verification note

The issue and draft PR report Windows observations and tests; this case and its repro were not independently run on Windows. The controlled experiment isolates process priorities, while the reported native scheduler smoke checked the explicit Normal setting rather than an omitted one.

## Sources

- [lidge-jun/opencodex#3634](https://github.com/lidge-jun/opencodex/issues/3634)
- [lidge-jun/opencodex#3638](https://github.com/lidge-jun/opencodex/pull/3638)
- [lidge-jun/opencodex@37b822b6d7](https://github.com/lidge-jun/opencodex/commit/37b822b6d7b16098d15f3f0347f1d987c5d96cea)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/src/service.ts#L1924-L1932)
- [lidge-jun/opencodex: tests/service/service.test.ts](https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/tests/service/service.test.ts#L2602-L2634)
- [learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element](https://learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element)
