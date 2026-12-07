---
id: macos-fd-duplication-floor-soft-limit
title: "A descriptor duplication floor above the soft limit fails"
category: processes
os: [macos]
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · limit issue inferred from code and Linux validation"
refs:
  - https://github.com/goat-si/goat/commit/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644
  - https://github.com/goat-si/goat/blob/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644/crates/goat2-sandbox/src/limits.rs#L393-L411
ontology:
  affects: [env-macos]
  manifests_as: [error-einval]
  caused_by: [mechanism-dup-floor-exceeds-rlimit]
---

# A descriptor duplication floor above the soft limit fails

## Symptom

INFERRED from the source: a test that duplicates a descriptor at a fixed floor of 900 can fail with `EINVAL` when the file descriptor soft limit is 256. The source identifies this as a macOS concern; no macOS failure run is recorded in the commit. A Linux run with the 256 limit passed after the change.

## Repro

Not run here. With `RLIMIT_NOFILE` set to 256, open a descriptor and call `fcntl(fd, F_DUPFD_CLOEXEC, 900)`. Inspect the return value and errno; the requested floor lies outside the allowed range.

## Cause

INFERRED from the code and limit: `F_DUPFD_CLOEXEC` must allocate a descriptor at or above its requested minimum, but the soft limit bounds descriptor numbers. A fixed floor that reaches or exceeds that bound cannot succeed.

## Workaround

Read `RLIMIT_NOFILE` and choose a floor below the current soft limit with enough space for the intended test slots; the project uses a limit-aware floor. Handle very low limits and occupied descriptor ranges explicitly rather than assuming spare slots exist.
