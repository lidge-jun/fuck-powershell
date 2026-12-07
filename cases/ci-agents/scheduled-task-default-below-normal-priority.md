---
id: scheduled-task-default-below-normal-priority
title: "A scheduled service can miss health deadlines at the default priority"
category: ci-agents
versions: "both"
failure: misleading-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/issues/3634
  - https://github.com/lidge-jun/opencodex/pull/3638
  - https://github.com/lidge-jun/opencodex/commit/37b822b6d7b16098d15f3f0347f1d987c5d96cea
  - https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/src/service.ts#L1924-L1932
  - https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/tests/service/service.test.ts#L2602-L2634
  - https://learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element
ontology:
  affects: [env-windows]
  invokes: [command-powershell]
  manifests_as: [error-process-timeout]
  caused_by: [mechanism-scheduled-task-default-priority]
  mitigated_by: [workaround-set-scheduled-task-priority]
  related_to: [case:scheduled-task-battery-defaults, case:startup-artifact-is-not-a-process]
---

# A scheduled service can miss health deadlines at the default priority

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
