---
title: "A detached child dies when its systemd service stops"
description: "services landmine — hard-error (linux · init systemd)"
sidebar:
  label: "systemd service stop kills detached child"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#systemd-cgroup-stop">systemd-cgroup-stop</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · init systemd</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux Ubuntu 24.04.4 systemd 255 · lidge-jun/opencodex#5750</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">CHILD HARNESS FAILURE</span></div><div class="row"><span class="k">Mechanism</span><span class="v">systemd cgroup stop</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">systemd transient scope</span></span></div></div>

## Symptom

A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident.

## Repro

Start a detached worker from a systemd user service and have it stop that same service. This illustrative reproduction was not run here.

## Cause

INFERRED: process detachment changes session relationships but does not move the child out of the service cgroup. With the default control-group kill mode systemd kills the remaining members when stopping the unit.

## Workaround

Where a user manager is reachable, start the worker in a separate transient scope with `systemd-run --user --scope`, and test that the scope can be created. The cited implementation falls back to a plain detached spawn if the probe fails; under a service that stops itself, that fallback can still leave the worker vulnerable.

## Refs

- <https://github.com/lidge-jun/opencodex/issues/5750>
- <https://github.com/lidge-jun/opencodex/commit/b97a392e5a469d2310252ed85c2eb4d7e9df349a>
- <https://github.com/lidge-jun/opencodex/blob/b97a392e5a469d2310252ed85c2eb4d7e9df349a/src/update/worker-launch.ts#L5-L14>
