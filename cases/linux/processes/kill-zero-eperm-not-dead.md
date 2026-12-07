---
id: kill-zero-eperm-not-dead
title: "A signal-zero permission error does not mean a process has exited"
category: processes
os: [linux]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b"
refs:
  - https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b
  - https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35
ontology:
  affects: [env-linux]
  manifests_as: [error-signal-permission]
  caused_by: [mechanism-signal-zero-permission]
  mitigated_by: [workaround-probe-owner-identity]
---

# A signal-zero permission error does not mean a process has exited

## Symptom

OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's lock.

## Repro

The incident recorded `kill(1777, 0)` returning EPERM for an existing root-owned thread. A reproduction requires an existing process the caller lacks permission to signal; it was not run in this drafting lane.

## Cause

INFERRED: signal zero checks existence and permission without delivering a signal. EPERM is a permission result, not proof of absence; ESRCH indicates no matching process in the caller's PID namespace.

## Workaround

Distinguish ESRCH from EPERM and other errors. Preserve an unknown holder unless independent creation identity and namespace evidence prove the record stale; permissions can also prevent that comparison.
