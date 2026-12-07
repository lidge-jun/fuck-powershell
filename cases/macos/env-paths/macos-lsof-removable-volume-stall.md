---
id: macos-lsof-removable-volume-stall
title: "macOS lsof can stall during removable volume activity"
category: env-paths
os: [macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex#9319"
refs:
  - https://github.com/lidge-jun/opencodex/pull/9319
  - https://github.com/lidge-jun/opencodex/commit/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7
  - https://github.com/lidge-jun/opencodex/blob/85b9c58e33d182ac62d7f4c2ff3846fac2ce65b7/src/server/port-reclaim.ts#L450-L459
  - https://github.com/lidge-jun/opencodex/issues/9272
ontology:
  affects: [env-macos]
  manifests_as: [error-process-timeout]
  caused_by: [mechanism-lsof-filesystem-stall]
---

# macOS lsof can stall during removable volume activity

## Symptom

OBSERVED: the cited change reports that during USB writes a macOS `lsof` socket-owner lookup stalled on filesystem metadata and exceeded a two-second tunnel-owner deadline, producing a 503 response.

## Repro

Run a bounded `lsof` socket-owner lookup while a removable volume is busy with writes. The recorded incident does not establish that all volumes or invocations stall. This sketch was not run here.

## Cause

The source attributes the delay to filesystem metadata access by `lsof` while the volume is busy. The precise filesystem and operating-system internals are not established.

## Workaround

For this specific loopback TCP ownership check, the application switched to a bounded `netstat -anv -p tcp` lookup and validates the table and owner. Treat missing or unrecognized output as an unknown lookup, not proof that a socket has no owner.
