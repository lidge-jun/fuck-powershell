---
title: "a long Run registry command can leave an autostart app silent at sign-in"
description: "OBSERVED: OpenCodex's fix commit reports that a user with a long Windows profile and npm prefix had a tray autostart command over 260 characters; the tray \"silently never launched after sign-in\". Its registry entry held…"
fp: {"id":"run-registry-command-260-limit","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-run-key-command-limit","label":"run key command limit"}],"fixes":[{"id":"workaround-payload-off-argv","label":"payload off argv"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/13a76a38a987bb916fe0e29bcc46a49de5007707","label":"lidge-jun/opencodex@13a76a38a9"},{"url":"https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/tests/windows-tray-run-limit.test.ts#L7-L23","label":"lidge-jun/opencodex: tests/windows-tray-run-limit.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L161-L193","label":"lidge-jun/opencodex: src/tray/windows.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L542-L549","label":"lidge-jun/opencodex: src/tray/windows.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L612-L619","label":"lidge-jun/opencodex: src/tray/windows.ts"},{"url":"https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys","label":"learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys"}],"summary":"OBSERVED: OpenCodex's fix commit reports that a user with a long Windows profile and npm prefix had a tray autostart command over 260 characters; the tray \"silently never launched after sign-in\". Its registry entry held…","fixAnchor":"workaround","src":"cases/windows/env-paths/run-registry-command-260-limit.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex@13a76a38a9](https://github.com/lidge-jun/opencodex/commit/13a76a38a987bb916fe0e29bcc46a49de5007707)
- [lidge-jun/opencodex: tests/windows-tray-run-limit.test.ts](https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/tests/windows-tray-run-limit.test.ts#L7-L23)
- [lidge-jun/opencodex: src/tray/windows.ts](https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L161-L193)
- [lidge-jun/opencodex: src/tray/windows.ts](https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L542-L549)
- [lidge-jun/opencodex: src/tray/windows.ts](https://github.com/lidge-jun/opencodex/blob/13a76a38a987bb916fe0e29bcc46a49de5007707/src/tray/windows.ts#L612-L619)
- [learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys](https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys)
