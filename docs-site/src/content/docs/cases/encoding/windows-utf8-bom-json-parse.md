---
title: "A UTF-8 BOM survives Node decoding and JSON.parse rejects it"
description: "OBSERVED: the commit adds a leading-BOM removal before JSON.parse and a test for Windows UTF-8 BOM imports; it records no pre-fix Windows exception."
fp: {"id":"windows-utf8-bom-json-parse","category":"encoding","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 arm64 · first-party probe 2026-12-07"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[{"id":"error-invalid-json","label":"invalid json"}],"mechanisms":[{"id":"mechanism-json-leading-bom","label":"json leading bom"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb","label":"lidge-jun/opencodex@fc0f24a57b"},{"url":"https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/src/cli/config-command.ts#L168-L172","label":"lidge-jun/opencodex: src/cli/config-command.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/tests/cli/cli-config-bom.test.ts#L12-L27","label":"lidge-jun/opencodex: tests/cli/cli-config-bom.test.ts"}],"summary":"OBSERVED: the commit adds a leading-BOM removal before JSON.parse and a test for Windows UTF-8 BOM imports; it records no pre-fix Windows exception.","fixAnchor":"workaround","src":"cases/cross-platform/encoding/windows-utf8-bom-json-parse.md","related":[{"id":"backslash-quote-ends-span","category":"args-quoting","title":"escaping a quote ENDS the quoted span, so one JSON argument silently becomes several","os":["windows"]},{"id":"ios-simctl-errors-print-usage-on-stdout","category":"exit-codes","title":"simctl writes its usage text to stdout on a bad subcommand, and its exit codes are not a stable vocabulary","os":["ios"]}]}
---

## Symptom

OBSERVED: the commit adds a leading-BOM removal before JSON.parse and a test for Windows UTF-8 BOM imports; it records no pre-fix Windows exception.

OBSERVED: On macOS 26.6.2 arm64, Node decoded a BOM-prefixed JSON byte sequence and `JSON.parse` raised `SyntaxError`; removing the leading U+FEFF yielded `{"a":1}`.

## Repro

In Windows PowerShell 5.1 (it works in a new temporary folder):

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-bom-" + [guid]::NewGuid().ToString("N")))
$f = Join-Path $dir 'input.json'
Set-Content -Encoding utf8 -LiteralPath $f -Value '{"a":1}'
node -e "const fs=require('fs'); const t=fs.readFileSync(process.argv[1],'utf8'); try { JSON.parse(t) } catch (e) { console.log('raw:', e.message) } console.log(JSON.parse(t.replace(/^\uFEFF/, '')))" $f
Remove-Item -LiteralPath $dir -Recurse
```

Windows PowerShell 5.1 writes UTF-8 with a BOM; the first parse fails and the second, after removing one leading U+FEFF, succeeds.

## Cause

The UTF-8 decoder exposes the BOM as U+FEFF; JSON.parse does not accept it before the JSON value. This is distinct from a BOM embedded in a JSON string.

## Workaround

Remove only a leading U+FEFF at the input boundary before parsing, preserving characters inside string values. Alternatively write BOM-free UTF-8.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.

## Sources

- [lidge-jun/opencodex@fc0f24a57b](https://github.com/lidge-jun/opencodex/commit/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb)
- [lidge-jun/opencodex: src/cli/config-command.ts](https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/src/cli/config-command.ts#L168-L172)
- [lidge-jun/opencodex: tests/cli/cli-config-bom.test.ts](https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/tests/cli/cli-config-bom.test.ts#L12-L27)
