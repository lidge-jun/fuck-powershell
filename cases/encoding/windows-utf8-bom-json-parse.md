---
id: windows-utf8-bom-json-parse
title: "A UTF-8 BOM survives Node decoding and JSON.parse rejects it"
category: encoding
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb
  - https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/src/cli/config-command.ts#L168-L172
  - https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/tests/cli/cli-config-bom.test.ts#L12-L27
ontology:
  affects: [env-windows]
  manifests_as: [error-invalid-json]
  caused_by: [mechanism-json-leading-bom]
---

# A UTF-8 BOM survives Node decoding and JSON.parse rejects it

## Symptom

OBSERVED: the commit adds a leading-BOM removal before JSON.parse and a test for Windows UTF-8 BOM imports; it records no pre-fix Windows exception.

## Repro

In Windows PowerShell 5.1, run `Set-Content -Encoding utf8 input.json '{"a":1}'`, then `node -e "const f=require('fs'); JSON.parse(f.readFileSync('input.json','utf8'))"`. Compare after removing one leading U+FEFF from the decoded string.

## Cause

The UTF-8 decoder exposes the BOM as U+FEFF; JSON.parse does not accept it before the JSON value. This is distinct from a BOM embedded in a JSON string.

## Workaround

Remove only a leading U+FEFF at the input boundary before parsing, preserving characters inside string values. Alternatively write BOM-free UTF-8.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.
