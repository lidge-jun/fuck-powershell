---
id: bun-windows-deleted-env-stale
title: "A deleted Bun environment variable can still read as present on Windows"
category: env-paths
versions: "both"
failure: silent
context: [script, ci]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/8ef6ad949e1c59127b408d7ff85692874b7325d7
  - https://github.com/lidge-jun/opencodex/blob/8ef6ad949e1c59127b408d7ff85692874b7325d7/tests/oauth/oauth-refresh.test.ts#L711-L721
  - https://github.com/lidge-jun/opencodex/actions/runs/37229867142
ontology:
  affects: [env-windows, runtime-bun]
  caused_by: [mechanism-bun-env-delete-stale]
  mitigated_by: [workaround-empty-env-value]
  related_to: [case:env-path-vs-PATH-casing]
---

# A deleted Bun environment variable can still read as present on Windows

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
