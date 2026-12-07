---
title: "PowerShell 5.1 passes an empty backup path to File Replace"
description: "args-quoting landmine — hard-error (5.1)"
sidebar:
  label: "powershell nullstring file replace"
---

<p class="case-eyebrow">args quoting · case</p>

<div class="case-badges"><span class="badge badge-version">5.1</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#powershell-null-string-conversion">powershell-null-string-conversion</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, powershell 51</span></div><div class="row"><span class="k">Fails as</span><span class="v">EMPTY BACKUP PATH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">powershell null string conversion</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">dotnet nullstring</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/738c6fa5d25b57a4df70e8377db028d24938b82c>
- <https://github.com/goat-si/goat/blob/738c6fa5d25b57a4df70e8377db028d24938b82c/scripts/install-goat2-server.ps1#L210-L218>
