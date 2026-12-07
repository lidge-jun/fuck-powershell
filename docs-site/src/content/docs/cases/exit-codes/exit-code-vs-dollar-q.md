---
title: "$? lies about native commands; check $LASTEXITCODE"
description: "A pipeline keeps going after a native command failed. CI stays green while the build inside it broke. Nothing threw, nothing stopped — the failure was simply never observed."
fp: {"id":"exit-code-vs-dollar-q","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"third-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[{"id":"command-git","label":"git"}],"failsAs":[],"mechanisms":[{"id":"mechanism-exit-code-propagation","label":"exit code propagation"}],"fixes":[{"id":"workaround-lastexitcode-gate","label":"lastexitcode gate"}],"unsafe":[],"refs":[{"url":"https://github.com/PowerShell/PowerShell/pull/10461","label":"PowerShell/PowerShell#10461"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122","label":"lidge-jun/ima2-gen@1442bd1fa5"}],"summary":"A pipeline keeps going after a native command failed. CI stays green while the build inside it broke. Nothing threw, nothing stopped — the failure was simply never observed.","fixAnchor":"workaround","src":"cases/windows/exit-codes/exit-code-vs-dollar-q.md","related":[{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"start-process-null-exitcode","category":"exit-codes","title":"a missing Start-Process exit code can turn a failed child into apparent success","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]},{"id":"explorer-exits-one","category":"exit-codes","title":"explorer.exe returns 1 on success — your spawn wrapper calls it failure","os":["windows"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]}]}
---

## Symptom

A pipeline keeps going after a native command failed. CI stays green while the
build inside it broke. Nothing threw, nothing stopped — the failure was simply
never observed.

## Repro

```powershell
git clone https://example.invalid/nope.git
if ($?) { "looks fine" }        # may print despite the failure in some shapes
"exit was: $LASTEXITCODE"       # 128 — the only honest signal
deploy-something                 # runs anyway
```

## Cause

PowerShell's error machinery (`$?`, try/catch, `$ErrorActionPreference`) is built
around cmdlets and ErrorRecords. Native commands communicate failure through exit
codes, which PowerShell before 7.4's `PSNativeCommandUseErrorActionPreference`
ignores by default. Even PowerShell's own tooling had this class of bug: the .NET
global tool wrapper failed to propagate the native return code until PR #10461
fixed it.

## Workaround

- After every native command that matters: `if ($LASTEXITCODE -ne 0) { throw ... }`.
- PowerShell 7.4+: set `$PSNativeCommandUseErrorActionPreference = $true`.
- In CI steps, prefer explicit exit-code checks over trusting the step to fail.

## Sources

- [PowerShell/PowerShell#10461](https://github.com/PowerShell/PowerShell/pull/10461)
- [lidge-jun/ima2-gen@1442bd1fa5](https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122)
