---
title: "A deleted Bun environment variable can still read as present on Windows"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "bun windows deleted env stale"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#bun-env-delete-stale">bun-env-delete-stale</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, bun</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">bun env delete stale</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">empty env value</span></span></div></div>

## Symptom

OBSERVED: OpenCodex's commit reports that Windows CI run 37229867142 using Bun 1.4.0 removed a proxy key from `Object.keys(process.env)` but direct property reads still returned its value. A proxy guard consequently remained enabled. The test comment states: “a deleted variable stops enumerating but property reads still return it”.

## Repro

This minimal sketch was not run independently; the CI observation used a proxy variable inherited by a child. On the affected Windows runtime, run from PowerShell:

```powershell
$env:FPX_DEMO = 'example'
@'
delete process.env.FPX_DEMO;
console.log(Object.keys(process.env).includes('FPX_DEMO'), process.env.FPX_DEMO);
'@ | Set-Content -Encoding ascii fpx-env-demo.js
bun fpx-env-demo.js
```

Compare enumeration with direct access; avoid using actual proxy credentials. Behavior on other Bun versions is not established by this report.

## Cause

The report establishes a disagreement between enumeration and direct reads after deletion. INFERRED: checking enumeration alone cannot establish that a guard using direct access will see the variable as absent. The internal runtime cause is not established.

## Workaround

Where an empty string is semantically equivalent to absence, assign an empty value and check that the consumer sees it. Otherwise launch with a deliberately prepared environment and verify the consumer's actual lookup. Account separately for case-insensitive Windows environment names.

## Verification note

The behavior was observed in the cited Windows CI run with Bun 1.4.0 and is reported in the commit; the PowerShell sketch above has not been run independently, and other Bun versions are untested.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/8ef6ad949e1c59127b408d7ff85692874b7325d7>
- <https://github.com/lidge-jun/opencodex/blob/8ef6ad949e1c59127b408d7ff85692874b7325d7/tests/oauth/oauth-refresh.test.ts#L711-L721>
- <https://github.com/lidge-jun/opencodex/actions/runs/37229867142>
