---
id: launchctl-domain-probe-errors
title: "A failed launchctl domain query does not prove a job is absent"
category: services
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 26 · lidge-jun/opencodex@1b98b686be"
refs:
  - https://github.com/lidge-jun/opencodex/commit/1b98b686be6e0661a571e1ea25852993cd96eb36
  - https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L100-L110
  - https://github.com/lidge-jun/opencodex/pull/7710
  - https://github.com/lidge-jun/opencodex/issues/7697
ontology:
  affects: [env-macos]
  invokes: [command-launchctl]
  caused_by: [mechanism-launchctl-domain-query-ambiguity]
  mitigated_by: [workaround-verify-launchd-state]
---

# A failed launchctl domain query does not prove a job is absent

## Symptom

OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can misclassify an unavailable domain.

## Repro

Compare launchctl print gui/$(id -u)/<missing-label> with a query for a nonexistent GUI domain, recording each exit code. The cited measurements used a throwaway label; this draft did not rerun them.

## Cause

A service query requires a reachable bootstrap domain. A domain lookup error does not answer whether a job exists in another domain. The recorded codes are observations on that host, not a universal status-code guarantee.

## Workaround

Query relevant GUI and user domains and preserve unknown for inaccessible domains or unexpected errors; only infer absence when the available evidence supports it. Avoid destructive repair on an unknown result.
