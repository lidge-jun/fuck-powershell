---
title: "a newly created scheduled task can appear absent to an immediate standard-token check"
description: "ci-agents landmine — misleading-error (both)"
sidebar:
  label: "scheduler registration view lags"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#scheduler-registration-visibility-delay">scheduler-registration-visibility-delay</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">TASK REGISTRATION NOT VISIBLE</span></div><div class="row"><span class="k">Mechanism</span><span class="v">scheduler registration visibility delay</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">bounded task registration recheck</span></span></div></div>

## Symptom

OBSERVED as reported by the OpenCodex commit: an elevated `schtasks /create` finished, but a one-shot non-elevated verification read the task as "not installed" and rolled it back before it would have appeared. The source describes a delay of a few hundred milliseconds. The commit does not establish that every machine exhibits this delay.

## Repro

Historical reconstruction, not independently run. On Windows, run this from a standard-token PowerShell session, accept the elevation prompt, then examine the query results. It creates and deletes a uniquely named test task; cleanup also prompts for elevation.

```powershell
$name = 'FpxProbe-' + [guid]::NewGuid().ToString('N')
$create = "schtasks.exe /create /tn $name /tr notepad.exe /sc onlogon /f"
try {
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList '-NoProfile', '-Command', $create
  1..5 | ForEach-Object {
    schtasks.exe /query /tn $name
    Write-Host "query exit: $LASTEXITCODE"
    Start-Sleep -Milliseconds 150
  }
} finally {
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList '-NoProfile', '-Command', "schtasks.exe /delete /tn $name /f"
}
```

A create failure, access restriction or a task that stays absent is not evidence of a transient view. This timing-sensitive sketch can miss the race even on an affected machine.

## Cause

The commit attributes the misleading check to a non-elevated Scheduler view lagging elevated creation or full registration. INFERRED: treating one immediate negative query as proof of failed creation can cause unnecessary rollback. The source does not establish the Scheduler's internal cause. This differs from `versioned-task-action-standard-token`, where the standard token lacks permission to rewrite an elevated task.

## Workaround

Recheck absence or incomplete registration over a bounded interval, and report a persistent failure. The project uses delays of 50, 150, 300 and 600 ms and retains ownership checks before rollback; it does not retry known conflicts or missing assets into success. Check access and actual creation errors separately rather than assuming every negative query is transient.

## Verification note

The commit describes the incident and the source states the delay, but the cited test injects a sequence of fake verification results. This draft has not been independently reproduced on Windows; the timing and cause remain historical claims.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/d83a07c82a999a12693886d0d3035a16eefe189d>
- <https://github.com/lidge-jun/opencodex/blob/d83a07c82a999a12693886d0d3035a16eefe189d/src/service.ts#L978-L1007>
- <https://github.com/lidge-jun/opencodex/blob/d83a07c82a999a12693886d0d3035a16eefe189d/tests/windows-elevation-spawn.test.ts#L744-L801>
