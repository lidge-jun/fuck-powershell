---
title: "A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths"
description: "OBSERVED in the source comment: \"a BOM-less UTF-8 VBS mis-decodes non-ASCII (e.g. Korean) profile paths on some WSH/codepage combinations\". The source does not record a specific error or host configuration. The failure…"
fp: {"id":"wsh-bomless-vbs-codepage","category":"encoding","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-default-encoding","label":"default encoding"}],"fixes":[{"id":"workaround-wsh-utf16le-bom","label":"wsh utf16le bom"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/77b966ca6c665cd8000f8747f9bba0ea02d4c65a","label":"lidge-jun/opencodex@77b966ca6c"},{"url":"https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L355-L364","label":"lidge-jun/opencodex: src/service.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L460-L465","label":"lidge-jun/opencodex: src/service.ts"}],"summary":"OBSERVED in the source comment: \"a BOM-less UTF-8 VBS mis-decodes non-ASCII (e.g. Korean) profile paths on some WSH/codepage combinations\". The source does not record a specific error or host configuration. The failure…","fixAnchor":"workaround","src":"cases/windows/encoding/wsh-bomless-vbs-codepage.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"oss-outfile-bom","category":"encoding","title":"Out-File writes UTF-16; your POSIX tools read garbage","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex@77b966ca6c](https://github.com/lidge-jun/opencodex/commit/77b966ca6c665cd8000f8747f9bba0ea02d4c65a)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L355-L364)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/77b966ca6c665cd8000f8747f9bba0ea02d4c65a/src/service.ts#L460-L465)
