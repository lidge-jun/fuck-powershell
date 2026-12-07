---
title: "a missing Start-Process exit code can turn a failed child into apparent success"
description: "exit-codes landmine — silent (both)"
sidebar:
  label: "start process null exitcode"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#exit-code-propagation">exit-code-propagation</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">powershell 51, pwsh 7, windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">exit code propagation</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">reject null process exitcode</span></span></div></div>

## Symptom

OBSERVED in the OpenCodex source comment: Windows PowerShell 5.1's process
`ExitCode` "can otherwise stay $null after -Wait" and `exit $null` "becomes exit 0
(false success)". The comment accompanies an elevated `Start-Process` wrapper;
the commit records no captured failing run. PowerShell's own tracker has the same symptom from other users: issue 5421 (Start-Process with -NoNewWindow or -RedirectStandard* and a separate Wait-Process never reports an exit code) and issue 20400 (exit code not populated with -NoNewWindow); the commonly reported workaround is to read $p.Handle before waiting. A missing status is distinct from a
known successful status, even if the wrapper returns zero.

## Repro

This is a diagnostic sketch, not a confirmed reproduction of the null status.
On Windows PowerShell 5.1, run:

```powershell
$p = Start-Process -FilePath "$env:ComSpec" -ArgumentList '/c exit /b 7' -Wait -PassThru
if ($null -eq $p.ExitCode) { 'missing exit status' } else { "exit status: $($p.ExitCode)" }
```

The child is instructed to exit 7. A result of 7 does not demonstrate the
reported issue; the conditions that lead to a null value are not established by
the cited commit. The original wrapper used `-Verb RunAs`, so elevation may also
matter. This sketch does not request elevation.

## Cause

INFERRED: a wrapper that forwards an absent process status as if it were a
numeric exit code can report success without confirming the child's result.
The source comment attributes the missing status to process handle lifetime,
but neither the diff nor its test establishes why it happens. The test mocks the
child and checks script text; it does not execute PowerShell or observe a null
`ExitCode`. The added handle access occurs after `-Wait`, so its effectiveness
for short-lived processes is also unverified.

## Workaround

Treat an absent `ExitCode` as an error before forwarding it:

```powershell
if ($null -eq $p.ExitCode) { throw 'Child process exit status unavailable' }
exit $p.ExitCode
```

OpenCodex also accesses `$p.Handle` after `-Wait`, but the source does not
establish that this restores the status. If the exit status is essential,
validate the complete launch and wait sequence on the target Windows version.
For launches that do not require `Start-Process`, a direct native invocation and
`$LASTEXITCODE` is another approach.

## Verification note

The cited commit contains an author comment and a mocked script-string test, not
an observed Windows failure or a demonstrated reliable trigger. Neither the
proposed handle explanation nor its effectiveness has been independently
verified here.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/d1ccd9f9f5c4a27bfca013dc4063a460286172e3>
- <https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/src/lib/windows-elevation.ts#L192-L215>
- <https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/tests/windows-elevation-spawn.test.ts#L60-L84>
- <https://github.com/PowerShell/PowerShell/issues/5421>
- <https://github.com/PowerShell/PowerShell/issues/20400>
