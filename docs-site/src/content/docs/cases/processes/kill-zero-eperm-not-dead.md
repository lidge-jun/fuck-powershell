---
title: "A signal-zero permission error does not mean a process has exited"
description: "processes landmine — hard-error (linux)"
sidebar:
  label: "kill zero EPERM not dead"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#signal-zero-permission">signal-zero-permission</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">SIGNAL PERMISSION</span></div><div class="row"><span class="k">Mechanism</span><span class="v">signal zero permission</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">probe owner identity</span></span></div></div>

## Symptom

OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's lock.

## Repro

The incident recorded `kill(1777, 0)` returning EPERM for an existing root-owned thread. A reproduction requires an existing process the caller lacks permission to signal; it was not run in this drafting lane.

## Cause

INFERRED: signal zero checks existence and permission without delivering a signal. EPERM is a permission result, not proof of absence; ESRCH indicates no matching process in the caller's PID namespace.

## Workaround

Distinguish ESRCH from EPERM and other errors. Preserve an unknown holder unless independent creation identity and namespace evidence prove the record stale; permissions can also prevent that comparison.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b>
- <https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35>
