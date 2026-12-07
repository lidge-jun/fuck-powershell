---
id: systemd-service-stop-kills-detached-child
title: "A detached child dies when its systemd service stops"
category: services
os: [linux]
applies:
  init: [systemd]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 24.04.4 systemd 255 · lidge-jun/opencodex#5750"
refs:
  - https://github.com/lidge-jun/opencodex/issues/5750
  - https://github.com/lidge-jun/opencodex/commit/b97a392e5a469d2310252ed85c2eb4d7e9df349a
  - https://github.com/lidge-jun/opencodex/blob/b97a392e5a469d2310252ed85c2eb4d7e9df349a/src/update/worker-launch.ts#L5-L14
  - https://github.com/lidge-jun/opencodex/issues/7967
ontology:
  affects: [env-linux]
  manifests_as: [error-child-harness-failure]
  caused_by: [mechanism-systemd-cgroup-stop]
  mitigated_by: [workaround-systemd-transient-scope]
---

# A detached child dies when its systemd service stops

## Symptom

A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident.

## Repro

Start a detached worker from a systemd user service and have it stop that same service. This illustrative reproduction was not run here.

## Cause

INFERRED: process detachment changes session relationships but does not move the child out of the service cgroup. With the default control-group kill mode systemd kills the remaining members when stopping the unit.

## Workaround

Where a user manager is reachable, start the worker in a separate transient scope with `systemd-run --user --scope`, and test that the scope can be created. The cited implementation falls back to a plain detached spawn if the probe fails; under a service that stops itself, that fallback can still leave the worker vulnerable.
