---
id: pid-reuse-stale-process-identity
title: "A recycled PID can make a stale owner record block startup"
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
  - https://github.com/goat-si/goat/issues/1274
  - https://github.com/goat-si/goat/commit/8aa1f96ab3bdcb6eb5511e26ce43a2f9aefb6c7e
  - https://github.com/goat-si/goat/commit/8c4197278677957f571555842180d9c7299919a2
  - https://github.com/lidge-jun/opencodex/issues/6987
ontology:
  affects: [env-linux]
  manifests_as: [error-owner-unverified]
  caused_by: [mechanism-reused-process-identifier]
  mitigated_by: [workaround-verify-process-identity]
---

# A recycled PID can make a stale owner record block startup

## Symptom

OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale files reproduced the refusal.

## Repro

The recorded incident can be reproduced by restoring the old process state files on the affected release after the PID has been assigned to an inaccessible process. No safe deterministic PID-reuse command is claimed here; this reproduction was not run in this drafting lane.

## Cause

INFERRED: PIDs name current processes, not durable identities. Reuse across reboot can make a stale record point to an unrelated owner; a signal probe alone cannot identify the original process.

## Workaround

Record and compare boot and creation identity in the relevant PID namespace before treating a holder as the same process. If identity cannot be established, retain the uncertainty rather than signal an unrelated process or delete its state.
