---
title: "Set-StrictMode turns missing JSON fields into crashes"
description: "A script parses a JSON manifest and reads optional fields ($entry.tag, $entry.artifacts.$arch). It works for months — then dies with PropertyNotFoundException the first time a manifest omits an optional field, because…"
fp: {"id":"strictmode-missing-property","category":"versions","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"}],"invokes":[{"id":"command-set-strictmode","label":"set strictmode"},{"id":"command-convertfrom-json","label":"convertfrom json"}],"failsAs":[{"id":"error-propertynotfound","label":"propertynotfound"}],"mechanisms":[{"id":"mechanism-strictmode-contract","label":"strictmode contract"}],"fixes":[{"id":"workaround-psobject-probe","label":"psobject probe"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/5fe703a73b78eab4a0e0bff1b9c0368d0d6018ad","label":"lidge-jun/cli-jaw@5fe703a73b"}],"summary":"A script parses a JSON manifest and reads optional fields ($entry.tag, $entry.artifacts.$arch). It works for months — then dies with PropertyNotFoundException the first time a manifest omits an optional field, because…","fixAnchor":"workaround","src":"cases/windows/versions/strictmode-missing-property.md","related":[]}
---

## Symptom

A script parses a JSON manifest and reads optional fields (`$entry.tag`,
`$entry.artifacts.$arch`). It works for months — then dies with
PropertyNotFoundException the first time a manifest omits an optional field,
because the script also sets `Set-StrictMode -Version Latest`.

## Repro

```powershell
Set-StrictMode -Version Latest
$entry = '{"name":"x"}' | ConvertFrom-Json
$entry.tag
# PropertyNotFoundException — without StrictMode this quietly yields $null
```

## Cause

StrictMode changes the CONTRACT of property access: missing note-properties go
from "$null" to "throw". Optional-field patterns written under default mode
become latent crashes when someone adds StrictMode later (usually to catch the
dq-regex class of bug — the two traps travel together).

## Workaround

```powershell
if ($entry.PSObject.Properties.Name -contains 'tag') { $entry.tag }
```

Probe `PSObject.Properties.Name` before dereferencing optional fields; the
referenced fix wraps every optional manifest access this way.

## Sources

- [lidge-jun/cli-jaw@5fe703a73b](https://github.com/lidge-jun/cli-jaw/commit/5fe703a73b78eab4a0e0bff1b9c0368d0d6018ad)
