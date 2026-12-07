---
title: "A detached child dies when its systemd service stops"
description: "A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident."
fp: {"id":"systemd-service-stop-kills-detached-child","category":"services","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux Ubuntu 24.04.4 systemd 255 · lidge-jun/opencodex#5750"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-child-harness-failure","label":"child harness failure"}],"mechanisms":[{"id":"mechanism-systemd-cgroup-stop","label":"systemd cgroup stop"}],"fixes":[{"id":"workaround-systemd-transient-scope","label":"systemd transient scope"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/5750","label":"lidge-jun/opencodex#5750"},{"url":"https://github.com/lidge-jun/opencodex/commit/b97a392e5a469d2310252ed85c2eb4d7e9df349a","label":"lidge-jun/opencodex@b97a392e5a"},{"url":"https://github.com/lidge-jun/opencodex/blob/b97a392e5a469d2310252ed85c2eb4d7e9df349a/src/update/worker-launch.ts#L5-L14","label":"lidge-jun/opencodex: src/update/worker-launch.ts"},{"url":"https://github.com/lidge-jun/opencodex/issues/7967","label":"lidge-jun/opencodex#7967"}],"summary":"A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident.","fixAnchor":"workaround","src":"cases/linux/services/systemd-service-stop-kills-detached-child.md","related":[{"id":"macos-multithreaded-fork-libsystem-abort","category":"processes","title":"A fork from a multithreaded macOS host can kill a child before exec","os":["macos"]},{"id":"child-env-missing-systemroot","category":"env-paths","title":"a minimal Windows child environment can prevent a Bun producer from starting","os":["windows"]}]}
---

## Symptom

A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident.

## Repro

Start a detached worker from a systemd user service and have it stop that same service. This illustrative reproduction was not run here.

## Cause

INFERRED: process detachment changes session relationships but does not move the child out of the service cgroup. With the default control-group kill mode systemd kills the remaining members when stopping the unit.

## Workaround

Where a user manager is reachable, start the worker in a separate transient scope with `systemd-run --user --scope`, and test that the scope can be created. The cited implementation falls back to a plain detached spawn if the probe fails; under a service that stops itself, that fallback can still leave the worker vulnerable.

## Sources

- [lidge-jun/opencodex#5750](https://github.com/lidge-jun/opencodex/issues/5750)
- [lidge-jun/opencodex@b97a392e5a](https://github.com/lidge-jun/opencodex/commit/b97a392e5a469d2310252ed85c2eb4d7e9df349a)
- [lidge-jun/opencodex: src/update/worker-launch.ts](https://github.com/lidge-jun/opencodex/blob/b97a392e5a469d2310252ed85c2eb4d7e9df349a/src/update/worker-launch.ts#L5-L14)
- [lidge-jun/opencodex#7967](https://github.com/lidge-jun/opencodex/issues/7967)
