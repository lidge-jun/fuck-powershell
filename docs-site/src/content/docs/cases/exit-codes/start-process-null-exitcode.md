---
title: "a missing Start-Process exit code can turn a failed child into apparent success"
description: "OBSERVED in the OpenCodex source comment: Windows PowerShell 5.1's process ExitCode \"can otherwise stay $null after -Wait\" and exit $null \"becomes exit 0 (false success)\". The comment accompanies an elevated…"
fp: {"id":"start-process-null-exitcode","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-start-process","label":"start process"}],"failsAs":[],"mechanisms":[{"id":"mechanism-exit-code-propagation","label":"exit code propagation"}],"fixes":[{"id":"workaround-reject-null-process-exitcode","label":"reject null process exitcode"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/d1ccd9f9f5c4a27bfca013dc4063a460286172e3","label":"lidge-jun/opencodex@d1ccd9f9f5"},{"url":"https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/src/lib/windows-elevation.ts#L192-L215","label":"lidge-jun/opencodex: src/lib/windows-elevation.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/tests/windows-elevation-spawn.test.ts#L60-L84","label":"lidge-jun/opencodex: tests/windows-elevation-spawn.test.ts"},{"url":"https://github.com/PowerShell/PowerShell/issues/5421","label":"PowerShell/PowerShell#5421"},{"url":"https://github.com/PowerShell/PowerShell/issues/20400","label":"PowerShell/PowerShell#20400"}],"summary":"OBSERVED in the OpenCodex source comment: Windows PowerShell 5.1's process ExitCode \"can otherwise stay $null after -Wait\" and exit $null \"becomes exit 0 (false success)\". The comment accompanies an elevated…","fixAnchor":"workaround","src":"cases/windows/exit-codes/start-process-null-exitcode.md","related":[{"id":"exit-code-vs-dollar-q","category":"exit-codes","title":"$? lies about native commands; check $LASTEXITCODE","os":["windows"]},{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]},{"id":"explorer-exits-one","category":"exit-codes","title":"explorer.exe returns 1 on success — your spawn wrapper calls it failure","os":["windows"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex@d1ccd9f9f5](https://github.com/lidge-jun/opencodex/commit/d1ccd9f9f5c4a27bfca013dc4063a460286172e3)
- [lidge-jun/opencodex: src/lib/windows-elevation.ts](https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/src/lib/windows-elevation.ts#L192-L215)
- [lidge-jun/opencodex: tests/windows-elevation-spawn.test.ts](https://github.com/lidge-jun/opencodex/blob/d1ccd9f9f5c4a27bfca013dc4063a460286172e3/tests/windows-elevation-spawn.test.ts#L60-L84)
- [PowerShell/PowerShell#5421](https://github.com/PowerShell/PowerShell/issues/5421)
- [PowerShell/PowerShell#20400](https://github.com/PowerShell/PowerShell/issues/20400)
