---
title: "A scheduled service can miss health deadlines at the default priority"
description: "ci-agents landmine — misleading-error (both)"
sidebar:
  label: "scheduled task default below normal priority"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#scheduled-task-default-priority">scheduled-task-default-priority</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">PROCESS TIMEOUT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">scheduled task default priority</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">set scheduled task priority</span></span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/issues/3634>
- <https://github.com/lidge-jun/opencodex/pull/3638>
- <https://github.com/lidge-jun/opencodex/commit/37b822b6d7b16098d15f3f0347f1d987c5d96cea>
- <https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/src/service.ts#L1924-L1932>
- <https://github.com/lidge-jun/opencodex/blob/37b822b6d7b16098d15f3f0347f1d987c5d96cea/tests/service/service.test.ts#L2602-L2634>
- <https://learn.microsoft.com/en-us/windows/win32/taskschd/taskschedulerschema-priority-settingstype-element>
