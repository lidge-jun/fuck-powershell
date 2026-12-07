---
title: "Tee-Object writes UTF-16, so grepping your own log returns zero matches twice over"
description: "You tee a test run to a log so you can grep it afterwards. The console output is perfect. Every subsequent filter returns zero matches — not an error, not a partial result, just nothing. So you conclude the suite…"
fp: {"id":"tee-object-utf16","category":"encoding","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["ci","script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[{"id":"command-tee-object","label":"tee object"}],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-default-encoding","label":"default encoding"}],"fixes":[{"id":"workaround-set-content-utf8nobom","label":"set content utf8nobom"},{"id":"workaround-dotnet-writealltext","label":"dotnet writealltext"}],"unsafe":[{"id":"workaround-out-file-utf8","label":"out file utf8"}],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/3","label":"lidge-jun/fuck-powershell#3"}],"summary":"You tee a test run to a log so you can grep it afterwards. The console output is perfect. Every subsequent filter returns zero matches — not an error, not a partial result, just nothing. So you conclude the suite…","fixAnchor":"workaround","src":"cases/windows/encoding/tee-object-utf16.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"oss-outfile-bom","category":"encoding","title":"Out-File writes UTF-16; your POSIX tools read garbage","os":["windows"]}]}
---

## Symptom

You tee a test run to a log so you can grep it afterwards. The console output is
perfect. Every subsequent filter returns **zero matches** — not an error, not a
partial result, just nothing. So you conclude the suite printed nothing and start
debugging the wrong thing.

## Repro

```powershell
"not ok 1 - boom" | Tee-Object -FilePath $env:TEMP\t.txt | Out-Null
```

```js
const raw = readFileSync(process.env.TEMP + "\\t.txt");
raw.slice(0, 8).toString("hex");                 // fffe6e006f007400  <- UTF-16LE + BOM
raw.toString("utf8").split(/\r?\n/)
   .filter((l) => /^not ok/.test(l)).length;     // 0
raw.toString("utf16le").split(/\r?\n/)
   .filter((l) => /^not ok/.test(l)).length;     // 0   <- still zero!
```

## Cause

Two layers, and fixing only the first still gives you zero:

1. `Tee-Object -FilePath` inherits the 5.1 default encoding: **UTF-16LE with
   BOM**. Reading as UTF-8 yields `n\0o\0t\0` — the anchor `^not ok` never matches.
2. Decode as `utf16le` and you *still* get zero, because the BOM survives as
   `U+FEFF` at the head of the first line, so `^` no longer sits against `n`.

The zero-match result is identical for "the file is empty", "the pattern is
wrong", and "the encoding is wrong", which is what makes this expensive.

## Workaround

```powershell
npm test 2>&1 | Out-File -Encoding utf8 run.log      # 5.1: UTF-8 with BOM
npm test 2>&1 | Set-Content -Encoding utf8NoBOM run.log  # 7+: clean
```

When a POSIX consumer must read it on 5.1, drop to .NET:
`[System.IO.File]::WriteAllText($path, $text)`. On the reader side, strip a
leading `U+FEFF` before anchoring — decoding correctly is not enough.

---

`oss-outfile-bom` covers `Out-File` and `>`. This is the same default reached
through a different cmdlet, and it deserves its own entry because `Tee-Object` is
specifically the thing you add **in order to grep later** — so the failure lands
exactly where you were about to look. The BOM-survives-utf16le-decode half is not
covered by that case either.

## Real-world hit

Hit while auditing a Windows CI failure in lidge-jun/codexclaw: the suite summary
lines were filtered out of a tee'd log, making a 1901-test run look like it
produced no output at all.

## Sources

- [lidge-jun/fuck-powershell#3](https://github.com/lidge-jun/fuck-powershell/issues/3)
