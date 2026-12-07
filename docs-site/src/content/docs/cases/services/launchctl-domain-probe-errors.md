---
title: "A failed launchctl domain query does not prove a job is absent"
description: "OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can…"
fp: {"id":"launchctl-domain-probe-errors","category":"services","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26 · lidge-jun/opencodex@1b98b686be"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-launchctl","label":"launchctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-launchctl-domain-query-ambiguity","label":"launchctl domain query ambiguity"}],"fixes":[{"id":"workaround-verify-launchd-state","label":"verify launchd state"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/1b98b686be6e0661a571e1ea25852993cd96eb36","label":"lidge-jun/opencodex@1b98b686be"},{"url":"https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L100-L110","label":"lidge-jun/opencodex: devlog/_plan/260911_hub_single_port/010_launchd_repair.md"},{"url":"https://github.com/lidge-jun/opencodex/pull/7710","label":"lidge-jun/opencodex#7710"},{"url":"https://github.com/lidge-jun/opencodex/issues/7697","label":"lidge-jun/opencodex#7697"}],"summary":"OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can…","fixAnchor":"workaround","src":"cases/macos/services/launchctl-domain-probe-errors.md","related":[]}
---

## Symptom

OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can misclassify an unavailable domain.

## Repro

Compare launchctl print gui/$(id -u)/<missing-label> with a query for a nonexistent GUI domain, recording each exit code. The cited measurements used a throwaway label; this draft did not rerun them.

## Cause

A service query requires a reachable bootstrap domain. A domain lookup error does not answer whether a job exists in another domain. The recorded codes are observations on that host, not a universal status-code guarantee.

## Workaround

Query relevant GUI and user domains and preserve unknown for inaccessible domains or unexpected errors; only infer absence when the available evidence supports it. Avoid destructive repair on an unknown result.

## Sources

- [lidge-jun/opencodex@1b98b686be](https://github.com/lidge-jun/opencodex/commit/1b98b686be6e0661a571e1ea25852993cd96eb36)
- [lidge-jun/opencodex: devlog/_plan/260911_hub_single_port/010_launchd_repair.md](https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L100-L110)
- [lidge-jun/opencodex#7710](https://github.com/lidge-jun/opencodex/pull/7710)
- [lidge-jun/opencodex#7697](https://github.com/lidge-jun/opencodex/issues/7697)
