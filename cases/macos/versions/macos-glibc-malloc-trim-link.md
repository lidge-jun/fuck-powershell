---
id: macos-glibc-malloc-trim-link
title: "A glibc malloc_trim call fails to link on macOS"
category: versions
os: [macos]
failure: hard-error
context: [script, ci]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · commit describes a link fix without a recorded failure"
refs:
  - https://github.com/goat-si/goat/commit/3da7bba7b8c3d761c9d90fd5d6f3d21c72e2e1e7
  - https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432
  - https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17
ontology:
  affects: [env-macos]
  manifests_as: [error-missing-link-symbol]
  caused_by: [mechanism-glibc-only-allocator-api]
  mitigated_by: [workaround-guard-glibc-allocator-api]
---

# A glibc malloc_trim call fails to link on macOS

## Symptom

INFERRED: a direct `malloc_trim` reference can fail to link on macOS. The commit describes a macOS link fix for an RSS example, but records no failing run or linker transcript.

## Repro

Not run here. An unconditional foreign function declaration and call to `malloc_trim(0)` in a native macOS executable can reach the link step without a corresponding symbol.

## Cause

INFERRED: `malloc_trim` is a glibc allocator API; macOS does not provide glibc as its system allocator. A Linux-only OS guard is also insufficient for non-glibc Linux targets.

## Workaround

Guard the call for Linux with the GNU libc environment and use a platform-specific implementation or no operation elsewhere. The cited wrapper does the latter.
