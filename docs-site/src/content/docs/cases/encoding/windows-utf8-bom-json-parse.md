---
title: "A UTF-8 BOM survives Node decoding and JSON.parse rejects it"
description: "encoding landmine — hard-error (windows · macos)"
sidebar:
  label: "windows UTF-8 BOM JSON parse"
---

<p class="case-eyebrow">encoding · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#json-leading-bom">json-leading-bom</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 arm64 · first-party probe 2026-12-07</span></div><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">INVALID JSON</span></div><div class="row"><span class="k">Mechanism</span><span class="v">json leading bom</span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb>
- <https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/src/cli/config-command.ts#L168-L172>
- <https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/tests/cli/cli-config-bom.test.ts#L12-L27>
