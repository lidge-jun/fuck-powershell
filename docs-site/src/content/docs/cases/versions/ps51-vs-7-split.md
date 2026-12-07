---
title: "powershell.exe and pwsh are different languages wearing one syntax"
description: "A script works in local testing but breaks in CI (or vice versa): encoding parameters do not exist, aliases behave differently, stderr handling changes, Unicode corrupts. Nothing in the script changed — only which…"
fp: {"id":"ps51-vs-7-split","category":"versions","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci"],"source":"third-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-actions-runner","label":"actions runner"},{"id":"env-windows","label":"windows"},{"id":"env-korean-codepage","label":"korean codepage"}],"invokes":[{"id":"command-set-content","label":"set content"}],"failsAs":[{"id":"error-parameterbinding","label":"parameterbinding"},{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-default-encoding","label":"default encoding"},{"id":"mechanism-alias-shadowing","label":"alias shadowing"}],"fixes":[{"id":"workaround-set-content-utf8nobom","label":"set content utf8nobom"},{"id":"workaround-pin-ps-version","label":"pin ps version"}],"unsafe":[],"refs":[{"url":"https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04","label":"parsaesmaili038/ticketing-v1@d5a4d513e3"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/322ac1801a5f7422792e690c5f8dcec87425a50b","label":"lidge-jun/cli-jaw@322ac1801a"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/dccabcd055a6a8d258487ae01512ad508161dd63","label":"lidge-jun/cli-jaw@dccabcd055"},{"url":"https://github.com/lidge-jun/cli-jaw/blob/main/scripts/install.ps1","label":"lidge-jun/cli-jaw: scripts/install.ps1"}],"summary":"A script works in local testing but breaks in CI (or vice versa): encoding parameters do not exist, aliases behave differently, stderr handling changes, Unicode corrupts. Nothing in the script changed — only which…","fixAnchor":"workaround","src":"cases/windows/versions/ps51-vs-7-split.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"curl-alias","category":"aliases","title":"curl silently becomes Invoke-WebRequest","os":["windows"]}]}
---

## Symptom

A script works in local testing but breaks in CI (or vice versa): encoding
parameters do not exist, aliases behave differently, stderr handling changes,
Unicode corrupts. Nothing in the script changed — only which PowerShell ran it.

## Repro

```powershell
# pwsh 7: works
Set-Content -Path out.txt -Value "한글" -Encoding utf8NoBOM
# Windows PowerShell 5.1: parameter does not exist
# Set-Content : Cannot bind parameter 'Encoding' ... "utf8NoBOM"
```

GitHub Actions `shell: powershell` selects 5.1; `shell: pwsh` selects 7. The
referenced CI fix migrated a Windows workflow from `powershell` to `pwsh` and to
`utf8NoBOM` explicitly because Unicode was corrupting in the 5.1 lane.

## Cause

Windows PowerShell 5.1 (.NET Framework) and PowerShell 7 (.NET) diverge in
encodings (default code page + BOM vs UTF-8), aliases (curl/wget), native stderr
handling, and available parameters. Scripts that "target PowerShell" without
pinning a version target two runtimes at once.

## Workaround

- Declare the floor: `#Requires -Version 5.1` and test both runtimes in CI when
  you must support both (the cli-jaw installer CI runs 5.1 and 7 lanes).
- In GitHub Actions, choose `shell: pwsh` deliberately, not by default.
- Gate 7-only parameters behind `$PSVersionTable.PSVersion.Major` checks.

## Sources

- [parsaesmaili038/ticketing-v1@d5a4d513e3](https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04)
- [lidge-jun/cli-jaw@322ac1801a](https://github.com/lidge-jun/cli-jaw/commit/322ac1801a5f7422792e690c5f8dcec87425a50b)
- [lidge-jun/cli-jaw@dccabcd055](https://github.com/lidge-jun/cli-jaw/commit/dccabcd055a6a8d258487ae01512ad508161dd63)
- [lidge-jun/cli-jaw: scripts/install.ps1](https://github.com/lidge-jun/cli-jaw/blob/main/scripts/install.ps1)
