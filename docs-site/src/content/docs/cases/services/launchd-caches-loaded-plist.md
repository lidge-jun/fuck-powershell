---
title: "Restarting a launchd job can keep an old plist definition"
description: "services landmine — silent (macos)"
sidebar:
  label: "launchd caches loaded plist"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#launchd-cached-job-definition">launchd-cached-job-definition</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos not-observed · source review describes the cached definition</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">launchd cached job definition</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">reload launchd definition</span></span></div></div>

## Symptom

INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not record a live reproduction.

## Repro

Not run: bootstrap a disposable agent, change only an environment variable in its plist, run launchctl kickstart -k for its label and compare the new process environment with the edited plist.

## Cause

INFERRED: kickstart restarts the manager's registered definition rather than rereading the edited plist. Comparing only executable arguments would miss an environment-only change.

## Workaround

For changed plist bytes, boot out the registration and bootstrap the updated plist in the correct domain. Wait for the old registration to drain and verify the new service; preserve a rollback path.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/6b62524e72d34e5e425e43ffee80c7c250bdb164>
- <https://github.com/lidge-jun/opencodex/blob/6b62524e72d34e5e425e43ffee80c7c250bdb164/src/service.ts#L2760-L2772>
