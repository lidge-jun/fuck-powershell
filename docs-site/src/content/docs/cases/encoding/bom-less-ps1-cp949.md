---
title: "A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution"
description: "A script containing non-ASCII string literals (Korean paths, emoji, accented names) behaves wrongly under Windows PowerShell 5.1: comparisons fail, files with localized names are not found, output is mojibake. The same…"
fp: {"id":"bom-less-ps1-cp949","category":"encoding","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-windows","label":"windows"},{"id":"env-korean-codepage","label":"korean codepage"}],"invokes":[],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-bom-sniffing","label":"bom sniffing"},{"id":"mechanism-default-encoding","label":"default encoding"}],"fixes":[{"id":"workaround-utf8-bom","label":"utf8 bom"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/blob/main/src/prompt/templates/a1-system.md","label":"lidge-jun/cli-jaw: src/prompt/templates/a1-system.md"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/7f0c655beb9eb3b3a426a3a155c88af232f12ff7","label":"lidge-jun/cli-jaw@7f0c655beb"},{"url":"https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de","label":"lidge-jun/opencodex@ff6916abcd"},{"url":"https://github.com/lidge-jun/opencodex/commit/22e156e25aed5bc06fc73a6e9c1fa00eb38049b3","label":"lidge-jun/opencodex@22e156e25a"}],"summary":"A script containing non-ASCII string literals (Korean paths, emoji, accented names) behaves wrongly under Windows PowerShell 5.1: comparisons fail, files with localized names are not found, output is mojibake. The same…","fixAnchor":"workaround","src":"cases/windows/encoding/bom-less-ps1-cp949.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"oss-outfile-bom","category":"encoding","title":"Out-File writes UTF-16; your POSIX tools read garbage","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]}]}
---

## Symptom

A script containing non-ASCII string literals (Korean paths, emoji, accented
names) behaves wrongly under Windows PowerShell 5.1: comparisons fail, files with
localized names are not found, output is mojibake. The same file runs perfectly
under pwsh 7. Console output "looking garbled" proves nothing — the corruption
happened at parse time.

## Repro

```powershell
# Save this WITHOUT a BOM as test.ps1 (UTF-8):   $s = "한글"; $s.Length
powershell.exe -File test.ps1   # 5.1 on a Korean host reads it as CP949: wrong Length
pwsh -File test.ps1             # 7: correct
```

The only reliable check is byte-level: inspect the literal's length/bytes, not how
the console renders it. This trap was documented as a hard rule for AI agents
writing Windows scripts (see ref): ".ps1 needs a UTF-8 BOM."

## Cause

Windows PowerShell 5.1 decides a script file's encoding by sniffing for a BOM.
No BOM means the legacy ANSI code page (CP949 on Korean systems, CP1252 on
Western ones). Every non-ASCII literal is corrupted before the script runs.
PowerShell 7 assumes UTF-8 by default, which is why the bug is invisible in
7-only testing — and why agents generating .ps1 files keep shipping it.

## Workaround

- Write .ps1 files as UTF-8 **with BOM** whenever 5.1 might run them.
- CI-lint your repo: any .ps1 containing non-ASCII bytes must start with EF BB BF.
- Verify with byte checks (`Format-Hex`, `$s.Length`), never with console output.

## Sources

- [lidge-jun/cli-jaw: src/prompt/templates/a1-system.md](https://github.com/lidge-jun/cli-jaw/blob/main/src/prompt/templates/a1-system.md)
- [lidge-jun/cli-jaw@7f0c655beb](https://github.com/lidge-jun/cli-jaw/commit/7f0c655beb9eb3b3a426a3a155c88af232f12ff7)
- [lidge-jun/opencodex@ff6916abcd](https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de)
- [lidge-jun/opencodex@22e156e25a](https://github.com/lidge-jun/opencodex/commit/22e156e25aed5bc06fc73a6e9c1fa00eb38049b3)
