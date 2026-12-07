---
title: "A UTF-8 BOM survives Node decoding and JSON.parse rejects it"
description: "encoding landmine — hard-error (both)"
sidebar:
  label: "windows UTF-8 BOM JSON parse"
---

<p class="case-eyebrow">encoding · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#json-leading-bom">json-leading-bom</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">INVALID JSON</span></div><div class="row"><span class="k">Mechanism</span><span class="v">json leading bom</span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb>
- <https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/src/cli/config-command.ts#L168-L172>
- <https://github.com/lidge-jun/opencodex/blob/fc0f24a57bb46ae440d29e8c1128fb9aa5a774cb/tests/cli/cli-config-bom.test.ts#L12-L27>
