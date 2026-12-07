---
title: "An inherited file description can keep a flock after close"
description: "OBSERVED: the PR reports two lock-busy failures in a concurrent spawn stress test without the fix, during verification reported on macOS. The commit attributes the failure to an inherited duplicate; that causal…"
fp: {"id":"flock-inherited-description-survives-close","category":"processes","os":["linux","macos"],"versions":null,"applies":{},"appliesSummary":"linux · macos","verifiedOn":["linux not-observed · platform not recorded in evidence","macos version-unrecorded · lidge-jun/opencodex#6917"],"failure":"hard-error","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"},{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-lock-busy","label":"lock busy"}],"mechanisms":[{"id":"mechanism-inherited-flock","label":"inherited flock"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/6917","label":"lidge-jun/opencodex#6917"},{"url":"https://github.com/lidge-jun/opencodex/commit/bf09e1afb02114f6ba4edc1e19f2d05c700938b6","label":"lidge-jun/opencodex@bf09e1afb0"},{"url":"https://github.com/lidge-jun/opencodex/blob/bf09e1afb02114f6ba4edc1e19f2d05c700938b6/desktop/src-tauri/src/cli_command_record.rs#L193-L218","label":"lidge-jun/opencodex: desktop/src-tauri/src/cli_command_record.rs"},{"url":"https://github.com/goat-si/goat/commit/8051682f41588fbe51ccf92edcd1059c652af242","label":"goat-si/goat@8051682f41"},{"url":"https://github.com/goat-si/goat/commit/ddc0ee74662779759dca34382278b03372a0f5e3","label":"goat-si/goat@ddc0ee7466"},{"url":"https://github.com/goat-si/goat/commit/deb6248dc9e549960e52ca917f34b03e499294fb","label":"goat-si/goat@deb6248dc9"},{"url":"https://github.com/goat-si/goat/commit/edb0251436d30e686bda2f04a38795c8c91564e3","label":"goat-si/goat@edb0251436"},{"url":"https://github.com/goat-si/goat/commit/f6222123f8a78e48d204539ff931ee9c5653be41","label":"goat-si/goat@f6222123f8"}],"summary":"OBSERVED: the PR reports two lock-busy failures in a concurrent spawn stress test without the fix, during verification reported on macOS. The commit attributes the failure to an inherited duplicate; that causal…","fixAnchor":"workaround","src":"cases/cross-platform/processes/flock-inherited-description-survives-close.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex#6917](https://github.com/lidge-jun/opencodex/pull/6917)
- [lidge-jun/opencodex@bf09e1afb0](https://github.com/lidge-jun/opencodex/commit/bf09e1afb02114f6ba4edc1e19f2d05c700938b6)
- [lidge-jun/opencodex: desktop/src-tauri/src/cli_command_record.rs](https://github.com/lidge-jun/opencodex/blob/bf09e1afb02114f6ba4edc1e19f2d05c700938b6/desktop/src-tauri/src/cli_command_record.rs#L193-L218)
- [goat-si/goat@8051682f41](https://github.com/goat-si/goat/commit/8051682f41588fbe51ccf92edcd1059c652af242)
- [goat-si/goat@ddc0ee7466](https://github.com/goat-si/goat/commit/ddc0ee74662779759dca34382278b03372a0f5e3)
- [goat-si/goat@deb6248dc9](https://github.com/goat-si/goat/commit/deb6248dc9e549960e52ca917f34b03e499294fb)
- [goat-si/goat@edb0251436](https://github.com/goat-si/goat/commit/edb0251436d30e686bda2f04a38795c8c91564e3)
- [goat-si/goat@f6222123f8](https://github.com/goat-si/goat/commit/f6222123f8a78e48d204539ff931ee9c5653be41)
