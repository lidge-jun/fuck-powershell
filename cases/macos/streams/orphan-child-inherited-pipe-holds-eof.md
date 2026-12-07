---
id: orphan-child-inherited-pipe-holds-eof
title: "An orphan child can keep a runner waiting for pipe EOF"
category: streams
os: [macos]
failure: hard-error
context: [script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex@832c07d1fd97600c631d4987a2a2601163102119"
refs:
  - https://github.com/lidge-jun/opencodex/pull/1035
  - https://github.com/lidge-jun/opencodex/commit/832c07d1fd97600c631d4987a2a2601163102119
  - https://github.com/lidge-jun/opencodex/blob/832c07d1fd97600c631d4987a2a2601163102119/tests/fake-codex-server.ts#L319-L333
  - https://github.com/goat-si/goat/commit/7dab3229e82837b673414c379d4add815ffa09b6
ontology:
  affects: [env-macos]
  manifests_as: [error-process-timeout]
  caused_by: [mechanism-inherited-pipe-writer]
---

# An orphan child can keep a runner waiting for pipe EOF

## Symptom

OBSERVED: a macOS CI job timed out after 30 minutes and cleaned up one orphaned Bun process. The PR attributes the hang to an orphaned fake server holding the worker stdout pipe open; that specific causal link is INFERRED.

## Repro

Not run: start a worker with piped stdout, have it spawn a child inheriting stdout, then terminate the worker while the child remains alive. A reader waiting for EOF remains blocked until the child closes its copy.


```sh
time sh -c 'sleep 3 &' | cat
```

## Cause

INFERRED: EOF requires every writer of the pipe to close; worker exit alone does not close a descendant’s inherited descriptor.

## Workaround

The fake uses a parent-death watchdog to exit when its spawner disappears. Account for PID reuse and permissions if adapting a PID-based check.
