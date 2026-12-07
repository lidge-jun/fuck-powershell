---
id: open-file-soft-limit-emfile
title: "A low open-file soft limit can cause EMFILE despite a higher hard limit"
category: processes
os: [macos]
failure: hard-error
context: [agent, ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@630681fed2"
refs:
  - https://github.com/goat-si/goat/commit/630681fed2c59f26bdf0940f174f2d14140f2f68
  - https://github.com/goat-si/goat/blob/630681fed2c59f26bdf0940f174f2d14140f2f68/crates/goat2-host/src/server.rs#L281-L367
  - https://github.com/goat-si/goat/blob/630681fed2c59f26bdf0940f174f2d14140f2f68/crates/goat2-host/src/ws/mod.rs#L4120-L4128
ontology:
  affects: [env-macos]
  manifests_as: [error-emfile-open-files]
  caused_by: [mechanism-nofile-soft-limit]
---

# A low open-file soft limit can cause EMFILE despite a higher hard limit

## Symptom

OBSERVED: a macOS test with a soft open-file limit of 256 and an unlimited hard limit failed with `EMFILE` (OS error 24) when the limit-raising fix was reverted. Parallel fixture stores and their open handles exhausted the process limit.

## Repro

On the cited checkout, in a shell with hard limit permitting the test's 4096 descriptors, set `ulimit -Sn 256` and run `cargo test --lib ws::` for the host library. The commit reports failure with the fix reverted and 10/10 passes of the overflow test with it. This draft did not rerun the test.

## Cause

`RLIMIT_NOFILE` has a current soft limit and a hard ceiling. The process encounters the soft limit even when the hard ceiling would permit more; descriptors used by sockets and other open resources also count.

## Workaround

Close unneeded descriptors and raise the process soft limit toward the hard limit when appropriate. The cited fix caps its requested value using macOS per-process constraints, checks for errors, and never lowers the limit. Children inherit the raised limit; code using `select()` may not handle high descriptor numbers. A low hard limit requires separate administrative configuration.
