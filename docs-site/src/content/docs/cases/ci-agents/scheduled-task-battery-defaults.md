---
title: "A scheduled task stays queued when the machine is on battery power"
description: "An unattended task is registered and a start is requested, but no output appears. The task remains Queued instead of running. This can happen inside a VM even when the guest has no physical battery."
fp: {"id":"scheduled-task-battery-defaults","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[],"mechanisms":[{"id":"mechanism-task-battery-conditions","label":"task battery conditions"}],"fixes":[{"id":"workaround-task-allow-battery","label":"task allow battery"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/4b47416042319f5c0e736930b7f3309e1b110d9f","label":"LilMGenius/show-me-the-env@4b47416042"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/4b47416042319f5c0e736930b7f3309e1b110d9f/test/cases/personal-migration.mjs#L81-L85","label":"LilMGenius/show-me-the-env: test/cases/personal-migration.mjs"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/bc9beaafb25555f443c5a786ffff367dd0b746a4","label":"LilMGenius/show-me-the-env@bc9beaafb2"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/bc9beaafb25555f443c5a786ffff367dd0b746a4/test/helpers/lab.mjs#L59-L66","label":"LilMGenius/show-me-the-env: test/helpers/lab.mjs"},{"url":"https://github.com/LilMGenius/ima2-gen/commit/9a74570eb4d43c6d353a862550eebca344282636","label":"LilMGenius/ima2-gen@9a74570eb4"},{"url":"https://github.com/LilMGenius/ima2-gen/blob/9a74570eb4d43c6d353a862550eebca344282636/bin/lib/serviceTemplates.ts#L123-L140","label":"LilMGenius/ima2-gen: bin/lib/serviceTemplates.ts"}],"summary":"An unattended task is registered and a start is requested, but no output appears. The task remains Queued instead of running. This can happen inside a VM even when the guest has no physical battery.","fixAnchor":"workaround","src":"cases/windows/ci-agents/scheduled-task-battery-defaults.md","related":[]}
---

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

## Sources

- [LilMGenius/show-me-the-env@4b47416042](https://github.com/LilMGenius/show-me-the-env/commit/4b47416042319f5c0e736930b7f3309e1b110d9f)
- [LilMGenius/show-me-the-env: test/cases/personal-migration.mjs](https://github.com/LilMGenius/show-me-the-env/blob/4b47416042319f5c0e736930b7f3309e1b110d9f/test/cases/personal-migration.mjs#L81-L85)
- [LilMGenius/show-me-the-env@bc9beaafb2](https://github.com/LilMGenius/show-me-the-env/commit/bc9beaafb25555f443c5a786ffff367dd0b746a4)
- [LilMGenius/show-me-the-env: test/helpers/lab.mjs](https://github.com/LilMGenius/show-me-the-env/blob/bc9beaafb25555f443c5a786ffff367dd0b746a4/test/helpers/lab.mjs#L59-L66)
- [LilMGenius/ima2-gen@9a74570eb4](https://github.com/LilMGenius/ima2-gen/commit/9a74570eb4d43c6d353a862550eebca344282636)
- [LilMGenius/ima2-gen: bin/lib/serviceTemplates.ts](https://github.com/LilMGenius/ima2-gen/blob/9a74570eb4d43c6d353a862550eebca344282636/bin/lib/serviceTemplates.ts#L123-L140)
