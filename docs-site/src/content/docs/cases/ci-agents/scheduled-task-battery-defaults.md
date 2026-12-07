---
title: "A scheduled task stays queued when the machine is on battery power"
description: "ci-agents landmine — silent (both)"
sidebar:
  label: "scheduled task battery defaults"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#task-battery-conditions">task-battery-conditions</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">task battery conditions</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">task allow battery</span></span></div></div>

## Symptom

An unattended task is registered and a start is requested, but no output appears.
The task remains Queued instead of running. This can happen inside a VM even when
the guest has no physical battery.

OBSERVED: the show-me-the-env commit `4b47416042` says its migration runner
never started and stayed queued when Hyper-V passed the unplugged host laptop's
battery state to the guest. Commit `bc9beaafb2` reports a fresh guest restore on
an unplugged host: a default task stayed Queued, while the same task with battery
start allowed ran; rebooting and logging on again did not fix the default task.
These are commit reports, not an independent reproduction for this draft.

## Repro

On a Windows laptop with a battery, unplug AC. In an interactive PowerShell
session, register a temporary task with default settings and request a start:

```powershell
$name = 'BatteryDemo-' + [guid]::NewGuid().ToString('N')
$out = Join-Path $env:TEMP ($name + '.txt')
$a = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -Command Set-Content -LiteralPath '$out' -Value ran"
Register-ScheduledTask -TaskName $name -Action $a -Settings (New-ScheduledTaskSettingsSet)
Start-ScheduledTask -TaskName $name
Get-ScheduledTask -TaskName $name | Select-Object State
Test-Path $out
# Compare: replace the settings with those in Workaround, then start again.
# Clean up after the comparison:
# Unregister-ScheduledTask -TaskName $name -Confirm:$false
# Remove-Item -LiteralPath $out -ErrorAction SilentlyContinue
```

The stock-cmdlet sketch is derived from the reported guest experiment; it was not
run independently here. Check battery state and task conditions if the result
differs. The queued state is an observation from the cited guest experiment,
not a promise about every configuration.

## Cause

Task Scheduler's default battery condition disallows starting on batteries. A
separate condition can stop an already running task when the machine switches to
battery. A successful request to start is therefore not proof the action ran.
The cited guest saw the host's battery state; the host's power source mattered to
the scheduled task in the guest.

INFERRED: an automation harness that waits for an output file can appear hung
without an error from its action, because that action has not started.

The ima2-gen service template explicitly disables both battery restrictions and
sets `ExecutionTimeLimit` to `PT0S`. Its comment says the default 72-hour limit
would terminate the server. That is a distinct time-limit setting; the commit
shows preventive configuration, not an observed 72-hour termination.

## Workaround

When running on battery is appropriate, explicitly configure both start and
continuation conditions and apply the settings to the task:

```powershell
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Set-ScheduledTask -TaskName $name -Settings $settings
Start-ScheduledTask -TaskName $name
Get-ScheduledTask -TaskName $name | Select-Object State
```

For XML registration, the cited service sets `DisallowStartIfOnBatteries` and
`StopIfGoingOnBatteries` to `false`. Choose the execution time limit separately
for long-running workloads. Verify task state and output rather than treating the
start request as proof of execution.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/4b47416042319f5c0e736930b7f3309e1b110d9f>
- <https://github.com/LilMGenius/show-me-the-env/blob/4b47416042319f5c0e736930b7f3309e1b110d9f/test/cases/personal-migration.mjs#L81-L85>
- <https://github.com/LilMGenius/show-me-the-env/commit/bc9beaafb25555f443c5a786ffff367dd0b746a4>
- <https://github.com/LilMGenius/show-me-the-env/blob/bc9beaafb25555f443c5a786ffff367dd0b746a4/test/helpers/lab.mjs#L59-L66>
- <https://github.com/LilMGenius/ima2-gen/commit/9a74570eb4d43c6d353a862550eebca344282636>
- <https://github.com/LilMGenius/ima2-gen/blob/9a74570eb4d43c6d353a862550eebca344282636/bin/lib/serviceTemplates.ts#L123-L140>
