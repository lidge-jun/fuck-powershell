---
title: "A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths"
description: "encoding landmine — silent (both)"
sidebar:
  label: "wsh bomless vbs codepage"
---

<p class="case-eyebrow">encoding · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#default-encoding">default-encoding</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">MOJIBAKE</span></div><div class="row"><span class="k">Mechanism</span><span class="v">default encoding</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">wsh utf16le bom</span></span></div></div>

## Symptom

OBSERVED in the source comment: "a BOM-less UTF-8 VBS mis-decodes non-ASCII (e.g. Korean) profile paths on some WSH/codepage combinations". The source does not record a specific error or host configuration. The failure depends on how the script is decoded, not just how output is displayed.

## Repro

On Windows with Windows Script Host, create two scripts that compare the same literal with Unicode character codes. Run on a system whose script decoding does not default to UTF-8:

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-wsh-" + [guid]::NewGuid().ToString("N")))
$literal = [string][char]0xD55C
$body = 'If AscW("' + $literal + '") = 54620 Then WScript.Quit 0 Else WScript.Quit 1'
[IO.File]::WriteAllText("$dir\u8.vbs", $body, [Text.UTF8Encoding]::new($false))
[IO.File]::WriteAllText("$dir\u16.vbs", $body, [Text.UnicodeEncoding]::new($false, $true))
cscript.exe //nologo "$dir\u8.vbs"
$LASTEXITCODE
cscript.exe //nologo "$dir\u16.vbs"
$LASTEXITCODE
Remove-Item -LiteralPath $dir -Recurse
```

Compare exit codes; the UTF-16LE version is the control. Results depend on the Windows code page and WSH configuration.

## Cause

INFERRED from the comment and fix: WSH can interpret BOM-less script bytes using a legacy code page, so a UTF-8 literal is decoded differently before VBScript evaluates it. This is a separate interpreter from PowerShell 5.1 and cmd, whose script encoding fixes differ.

## Workaround

Emit the VBS launcher as UTF-16LE with a BOM. The cited installer uses Node's `utf16le` encoding and prepends U+FEFF before writing the generated launcher. Test the actual host and avoid treating console display alone as proof of string integrity.

## Verification note

The commit states the decoding problem and implements the mitigation but does not provide a standalone observed run. This reproduction is a historical sketch and has not been run on Windows here.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/77b966ca6c665cd8000f8747f9bba0ea02d4c65a>
- <https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L355-L364>
- <https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L460-L465>
