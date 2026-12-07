---
title: "A failed launchctl domain query does not prove a job is absent"
description: "services landmine — silent (macos)"
sidebar:
  label: "launchctl domain probe errors"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#launchctl-domain-query-ambiguity">launchctl-domain-query-ambiguity</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26 · lidge-jun/opencodex@1b98b686be</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">launchctl domain query ambiguity</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">verify launchd state</span></span></div></div>

## Symptom

OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can misclassify an unavailable domain.

## Repro

Compare launchctl print gui/$(id -u)/<missing-label> with a query for a nonexistent GUI domain, recording each exit code. The cited measurements used a throwaway label; this draft did not rerun them.

## Cause

A service query requires a reachable bootstrap domain. A domain lookup error does not answer whether a job exists in another domain. The recorded codes are observations on that host, not a universal status-code guarantee.

## Workaround

Query relevant GUI and user domains and preserve unknown for inaccessible domains or unexpected errors; only infer absence when the available evidence supports it. Avoid destructive repair on an unknown result.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/1b98b686be6e0661a571e1ea25852993cd96eb36>
- <https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L100-L110>
