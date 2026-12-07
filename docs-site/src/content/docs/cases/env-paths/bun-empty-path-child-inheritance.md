---
title: "Bun can replace an empty child PATH with the parent PATH"
description: "OBSERVED: a child printed the parent's nonempty PATH despite its Bun 1.3.14 parent setting process.env.PATH = \"\". The 1.4.0 canary passed the empty value instead. Tests then failed because their shell scripts depended…"
fp: {"id":"bun-empty-path-child-inheritance","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@68137e2000"],"failure":"silent","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-bun-empty-path-inherited","label":"bun empty path inherited"}],"fixes":[{"id":"workaround-hermetic-test-path","label":"hermetic test path"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/68137e2000552c9fb814b23cf231ccb722f78a4f","label":"lidge-jun/opencodex@68137e2000"},{"url":"https://github.com/lidge-jun/opencodex/blob/68137e2000552c9fb814b23cf231ccb722f78a4f/devlog/_plan/260814_bun14-preview-dev/012_canary_findings.md#L42-L64","label":"lidge-jun/opencodex: devlog/_plan/260814_bun14-preview-dev/012_canary_findings.md"}],"summary":"OBSERVED: a child printed the parent's nonempty PATH despite its Bun 1.3.14 parent setting process.env.PATH = \"\". The 1.4.0 canary passed the empty value instead. Tests then failed because their shell scripts depended…","fixAnchor":"workaround","src":"cases/macos/env-paths/bun-empty-path-child-inheritance.md","related":[]}
---

## Symptom

OBSERVED: a child printed the parent's nonempty PATH despite its Bun 1.3.14 parent setting `process.env.PATH = ""`. The 1.4.0 canary passed the empty value instead. Tests then failed because their shell scripts depended on `dirname` and `cat`.

## Repro

Set `process.env.PATH = ""` in a Bun process and spawn `/bin/sh` to print its PATH; compare Bun 1.3.14 with 1.4.0-canary.1. Not rerun here; ensure the launching parent initially has a nonempty PATH.

## Cause

Bun 1.3.14 substituted the inherited PATH for the explicitly empty value in this observation; the canary propagated the value. Do not assume empty PATH isolates executable lookup on the affected runtime.

## Workaround

Use an explicit controlled nonempty PATH and verify it in the child. The tests used `/usr/bin:/bin` to keep required utilities while excluding their target executable; adapt that list to the host.

## Sources

- [lidge-jun/opencodex@68137e2000](https://github.com/lidge-jun/opencodex/commit/68137e2000552c9fb814b23cf231ccb722f78a4f)
- [lidge-jun/opencodex: devlog/_plan/260814_bun14-preview-dev/012_canary_findings.md](https://github.com/lidge-jun/opencodex/blob/68137e2000552c9fb814b23cf231ccb722f78a4f/devlog/_plan/260814_bun14-preview-dev/012_canary_findings.md#L42-L64)
