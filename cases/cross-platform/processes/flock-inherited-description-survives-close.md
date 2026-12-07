---
id: flock-inherited-description-survives-close
title: "An inherited file description can keep a flock after close"
category: processes
os: [linux, macos]
failure: hard-error
context: [script]
source: first-party
repro: verified
verified_on:
  - "linux not-observed · platform not recorded in evidence"
  - "macos version-unrecorded · lidge-jun/opencodex#6917"
refs:
  - https://github.com/lidge-jun/opencodex/pull/6917
  - https://github.com/lidge-jun/opencodex/commit/bf09e1afb02114f6ba4edc1e19f2d05c700938b6
  - https://github.com/lidge-jun/opencodex/blob/bf09e1afb02114f6ba4edc1e19f2d05c700938b6/desktop/src-tauri/src/cli_command_record.rs#L193-L218
ontology:
  affects: [env-linux, env-macos]
  manifests_as: [error-lock-busy]
  caused_by: [mechanism-inherited-flock]
---

# An inherited file description can keep a flock after close

## Symptom

OBSERVED: the PR reports two lock-busy failures in a concurrent spawn stress test without the fix, during verification reported on macOS. The commit attributes the failure to an inherited duplicate; that causal explanation is INFERRED.

## Repro

Not run: acquire flock, fork while holding the file descriptor, close the parent descriptor, and attempt a nonblocking lock through a fresh open while the child retains its copy.


```python
import fcntl, os, time
f = open('/tmp/flock-example', 'w')
fcntl.flock(f, fcntl.LOCK_EX)
if os.fork() == 0:
    time.sleep(5)
    os._exit(0)
f.close()
g = open('/tmp/flock-example', 'w')
fcntl.flock(g, fcntl.LOCK_EX | fcntl.LOCK_NB)  # may raise BlockingIOError
```

## Cause

INFERRED: on Linux flock is associated with the open file description shared across fork; close of one duplicate does not release the lock while another remains.

## Workaround

Explicitly unlock before closing the owning guard as in the fix, and control descriptor inheritance. Unlock changes the shared lock for all duplicates, so use it only when ownership is truly ending.
