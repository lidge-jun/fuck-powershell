---
title: "A recycled PID can make a stale owner record block startup"
description: "processes landmine — hard-error (linux)"
sidebar:
  label: "pid reuse stale process identity"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#reused-process-identifier">reused-process-identifier</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">OWNER UNVERIFIED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">reused process identifier</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">verify process identity</span></span></div></div>

## Symptom

OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale files reproduced the refusal.

## Repro

The recorded incident can be reproduced by restoring the old process state files on the affected release after the PID has been assigned to an inaccessible process. No safe deterministic PID-reuse command is claimed here; this reproduction was not run in this drafting lane.

## Cause

INFERRED: PIDs name current processes, not durable identities. Reuse across reboot can make a stale record point to an unrelated owner; a signal probe alone cannot identify the original process.

## Workaround

Record and compare boot and creation identity in the relevant PID namespace before treating a holder as the same process. If identity cannot be established, retain the uncertainty rather than signal an unrelated process or delete its state.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b>
- <https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35>
