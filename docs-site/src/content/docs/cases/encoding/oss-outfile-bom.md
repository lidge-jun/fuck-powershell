---
title: "Out-File writes UTF-16; your POSIX tools read garbage"
description: "A file generated in a Windows CI step looks fine in PowerShell but breaks every downstream consumer: git shows the whole file changed, grep finds nothing, Node or Python parse errors on \"empty\" content, diffs are full…"
fp: {"id":"oss-outfile-bom","category":"encoding","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["ci","script"],"source":"third-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"runtime-node","label":"node"},{"id":"runtime-python","label":"python"},{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[{"id":"command-out-file","label":"out file"}],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-default-encoding","label":"default encoding"}],"fixes":[{"id":"workaround-set-content-utf8nobom","label":"set content utf8nobom"},{"id":"workaround-dotnet-writealltext","label":"dotnet writealltext"}],"unsafe":[{"id":"workaround-out-file-utf8","label":"out file utf8"}],"refs":[{"url":"https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04","label":"parsaesmaili038/ticketing-v1@d5a4d513e3"}],"summary":"A file generated in a Windows CI step looks fine in PowerShell but breaks every downstream consumer: git shows the whole file changed, grep finds nothing, Node or Python parse errors on \"empty\" content, diffs are full…","fixAnchor":"workaround","src":"cases/windows/encoding/oss-outfile-bom.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]}]}
---

## Symptom

A file generated in a Windows CI step looks fine in PowerShell but breaks every
downstream consumer: git shows the whole file changed, grep finds nothing, Node
or Python parse errors on "empty" content, diffs are full of `\x00`.

## Repro

```powershell
# Windows PowerShell 5.1
"hello" | Out-File hello.txt
# bytes: FF FE 68 00 65 00 ...   <- UTF-16LE with BOM
"hello" > hello2.txt              # same: > IS Out-File
```

## Cause

In Windows PowerShell 5.1, `Out-File` (and therefore the `>` redirection operator)
defaults to UTF-16LE with BOM. POSIX toolchains expect UTF-8 without BOM. The
referenced CI fix migrated a workflow to `Set-Content -Encoding utf8NoBOM` under
pwsh after Unicode content corrupted in the 5.1 lane. PowerShell 7 changed the
default to BOM-less UTF-8, so the same script writes different bytes per runtime.

## Workaround

- Always pass an explicit encoding: `Out-File -Encoding utf8` (5.1: writes BOM)
  or `Set-Content -Encoding utf8NoBOM` (7+).
- On 5.1, when you need BOM-less UTF-8, drop to .NET:
  `[System.IO.File]::WriteAllText($path, $text)`.
- Lint generated artifacts for BOMs in CI.

## Sources

- [parsaesmaili038/ticketing-v1@d5a4d513e3](https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04)
