---
id: bun-spawnsync-timeout-hang
title: "Bun spawnSync can spin beyond its own timeout"
category: processes
os: [macos, linux]
failure: hard-error
context: [agent, ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded arm64 · lidge-jun/opencodex@95bee2781f"
  - "linux version-unrecorded · lidge-jun/opencodex@95bee2781f"
refs:
  - https://github.com/lidge-jun/opencodex/commit/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e
  - https://github.com/lidge-jun/opencodex/blob/95bee2781fd64b37e6bbe5ca0ba7b3d5ba1f739e/devlog/_plan/261012_4956_spawnsync_exit_stall/000_plan.md#L3-L15
  - https://github.com/oven-sh/bun/issues/34069
  - https://github.com/oven-sh/bun/pull/44581
ontology:
  affects: [env-macos, env-linux, runtime-bun]
  manifests_as: [error-process-timeout]
  caused_by: [mechanism-bun-spawnsync-finalizer-poll-drift]
  mitigated_by: [workaround-native-process-deadline]
---

# Bun spawnSync can spin beyond its own timeout

## Symptom

OBSERVED: Bun 1.4.0 `spawnSync` hung beyond a 15-second timeout in Linux CI. A macOS arm64 fixture hung in 10 of 12 runs; the same fixture returned in 12 of 12 on Bun 1.4.3.

## Repro

Run the cited commit's `tests/ci-workflows/test-runner-spawnsync-finalizer.test.ts` with Bun 1.4.0 and then 1.4.3. Its parent process bounds the child independently. Not rerun here.

## Cause

The cited upstream diagnosis identifies finalizers decrementing a cached private event-loop poll count while `spawnSync` waits; later child exits can be missed and the call can spin after its timeout. The Linux process was observed spinning with a zombie child; the counter itself was not observed in those dumps.

## Workaround

Upgrade the test runner to Bun 1.4.3, which includes upstream fix #44581 for #34069. When a separate deadline is required, use asynchronous spawn and an independent watchdog with a bounded reap; a timer in the blocked synchronous process cannot rescue it.
