---
title: "PowerShell 5.1 passes an empty backup path to File Replace"
description: "OBSERVED: the commit describes an installer upgrade in which PowerShell 5.1 “turned $null into an empty path” for the File.Replace backup argument and reports a red/green run on a Windows host. The cited change replaces…"
fp: {"id":"powershell-nullstring-file-replace","category":"args-quoting","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"shell-powershell-51","label":"powershell 51"}],"invokes":[],"failsAs":[{"id":"error-empty-backup-path","label":"empty backup path"}],"mechanisms":[{"id":"mechanism-powershell-null-string-conversion","label":"powershell null string conversion"}],"fixes":[{"id":"workaround-dotnet-nullstring","label":"dotnet nullstring"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/738c6fa5d25b57a4df70e8377db028d24938b82c","label":"goat-si/goat@738c6fa5d2"},{"url":"https://github.com/goat-si/goat/blob/738c6fa5d25b57a4df70e8377db028d24938b82c/scripts/install-goat2-server.ps1#L210-L218","label":"goat-si/goat: scripts/install-goat2-server.ps1"}],"summary":"OBSERVED: the commit describes an installer upgrade in which PowerShell 5.1 “turned $null into an empty path” for the File.Replace backup argument and reports a red/green run on a Windows host. The cited change replaces…","fixAnchor":"workaround","src":"cases/windows/args-quoting/powershell-nullstring-file-replace.md","related":[]}
---

## Symptom

OBSERVED: the commit describes an installer upgrade in which PowerShell 5.1 “turned $null into an empty path” for the `File.Replace` backup argument and reports a red/green run on a Windows host. The cited change replaces `$null` with `[NullString]::Value`. No exception text or Windows build is recorded in the commit.

## Repro

In Windows PowerShell 5.1, use a fresh temporary directory on one volume and create separate files for each attempt:

```powershell
$dir = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
[IO.Directory]::CreateDirectory($dir) | Out-Null
$src = Join-Path $dir 'source.txt'
$dst = Join-Path $dir 'destination.txt'
[IO.File]::WriteAllText($src, 'new')
[IO.File]::WriteAllText($dst, 'old')
try { [IO.File]::Replace($src, $dst, $null) } catch { $_ | Format-List * -Force }
# Reset both files even if the first call unexpectedly succeeds.
[IO.File]::WriteAllText($src, 'new')
[IO.File]::WriteAllText($dst, 'old')
[IO.File]::Replace($src, $dst, [NullString]::Value)
[IO.File]::ReadAllText($dst)
```

Compare the first call and its error with the second call and destination content. This sketch was not run on Windows in this lane. Remove the temporary directory after inspecting it.

## Cause

INFERRED from the commit: PowerShell's conversion at the .NET string argument boundary supplies an empty string for `$null`, whereas `File.Replace` uses a null backup filename to request no backup. An empty path is not the same as a null reference.

## Workaround

Pass `[NullString]::Value` as the third argument when invoking `File.Replace` without a backup from Windows PowerShell 5.1, as in the cited installer. Use a real backup path if a backup is required.

## Verification note

The commit reports a red/green run, but this standalone sketch has not been run on Windows in this present lane. The source does not establish behavior for PowerShell 7 or provide the exact error message.

## Sources

- [goat-si/goat@738c6fa5d2](https://github.com/goat-si/goat/commit/738c6fa5d25b57a4df70e8377db028d24938b82c)
- [goat-si/goat: scripts/install-goat2-server.ps1](https://github.com/goat-si/goat/blob/738c6fa5d25b57a4df70e8377db028d24938b82c/scripts/install-goat2-server.ps1#L210-L218)
