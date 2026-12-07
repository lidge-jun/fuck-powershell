---
title: "a long Run registry command can leave an autostart app silent at sign-in"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "run registry command 260 limit"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#run-key-command-limit">run-key-command-limit</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">run key command limit</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">payload off argv</span></span></div></div>

## Symptom

OBSERVED: OpenCodex's fix commit reports that a user with a long Windows profile
and npm prefix had a tray autostart command over 260 characters; the tray
"silently never launched after sign-in". Its registry entry held a full
PowerShell invocation and several paths. The commit reports the incident, not a
recording of a controlled Windows logon test.

## Repro

INFERRED diagnostic experiment, using a disposable Windows account: in
PowerShell create two uniquely named HKCU Run entries. The short control and the
long entry each write a separate marker after sign-in. The long command pads an
encoded script with a comment; its executable and file paths remain short.

```powershell
$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$names = 'FPXRunShortProbe', 'FPXRunLongProbe'
foreach ($m in 'fpx-run-short.txt', 'fpx-run-long.txt') {
    if (Test-Path (Join-Path $env:TEMP $m)) { throw "Marker already exists: $m" }
}
foreach ($name in $names) {
    if ((Get-Item $key).GetValueNames() -contains $name) {
        throw "Probe value already exists: $name"
    }
}
$short = 'powershell.exe -NoProfile -Command "Set-Content -Path (Join-Path $env:TEMP fpx-run-short.txt) -Value ok"'
$script = 'Set-Content -Path (Join-Path $env:TEMP fpx-run-long.txt) -Value ok' + "`n#" + ('x' * 250)
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($script))
$long = 'powershell.exe -NoProfile -EncodedCommand ' + $encoded
$short.Length; $long.Length
New-ItemProperty -Path $key -Name $names[0] -Value $short -PropertyType String | Out-Null
New-ItemProperty -Path $key -Name $names[1] -Value $long -PropertyType String | Out-Null
```

Sign out and back in to the same account. Check `fpx-run-short.txt` and
`fpx-run-long.txt` in `$env:TEMP`; a short marker without a long marker is
consistent with the reported failure but does not rule out other startup causes.
The script refuses to start if a probe value or marker already exists, so the cleanup below only removes what the probe created:

```powershell
$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
Remove-ItemProperty -Path $key -Name FPXRunShortProbe,FPXRunLongProbe
Remove-Item (Join-Path $env:TEMP 'fpx-run-short.txt'), (Join-Path $env:TEMP 'fpx-run-long.txt') -ErrorAction SilentlyContinue
```

## Cause

Microsoft documents a maximum of 260 characters for the command line in a Run
or RunOnce registry value. This limit concerns the complete startup command,
not the length of one filesystem path and not the separate CreateProcess command
line limit. INFERRED: a command assembled from individually valid paths can
exceed the Run limit while its registry value is still present; registration
alone does not establish that the program ran.

## Workaround

Keep the registered command short and put the longer invocation in an owned
launcher at a short path. OpenCodex writes a VBS launcher containing its full
PowerShell command and registers a shorter `wscript.exe` invocation; it checks
the resulting Run command length and refuses installation if it exceeds 260.
A short launcher path still matters: the wrapper itself can be too long. Protect
the launcher from untrusted replacement and check actual application liveness
separately from registry registration.

## Verification note

The commit reports the Windows sign-in symptom. Its regression test only checks
constructed command strings: the old form exceeds 260 and the new form is at
most 260. It does not perform a Windows sign-in. The standalone experiment above
has not been run here, and its outcome and exact boundary behavior need Windows
verification. The limit is attributed to Microsoft's Run-key documentation.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/13a76a38a987bb916fe0e29bcc46a49de5007707>
- <https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/tests/windows-tray-run-limit.test.ts#L7-L23>
- <https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L161-L193>
- <https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L542-L549>
- <https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L612-L619>
- <https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys>
