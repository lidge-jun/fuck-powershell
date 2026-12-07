---
id: linux-glibc-freed-memory-retained
title: "Freed glibc heap pages can remain resident until trimmed"
category: processes
os: [linux]
applies:
  libc: glibc
failure: silent
context: [script, ci]
source: first-party
repro: verified
verified_on:
  - "linux kernel=6.12 glibc 2.39 · goat-si/goat@53accadd75"
refs:
  - https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432
  - https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L1-L29
  - https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L42-L46
  - https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17
  - https://man7.org/linux/man-pages/man3/malloc_trim.3.html
ontology:
  affects: [env-linux]
  caused_by: [mechanism-glibc-retains-free-heap]
  mitigated_by: [workaround-trim-released-glibc-heap]
---

# Freed glibc heap pages can remain resident until trimmed

## Symptom

OBSERVED on Linux: after unloading a model, the probe recorded RSS of 355–469 MB until `malloc_trim(0)` reduced it to 67 MB. This is a probe measurement, not a whole-host before-and-after result.

## Repro

Not run here. The linked probe runs the real model code and reports `/proc/self/status` RSS before and after unload; compare with `PROBE_TRIM=1` as described in its documentation. The exact workload and allocator state matter.

## Cause

INFERRED: freed allocations can stay in glibc arenas for reuse instead of immediately returning all pages to the kernel. High RSS alone does not establish a live-object leak.

## Workaround

Release the large live objects first, then consider `malloc_trim(0)` at an infrequent release point on Linux glibc. It only attempts to return free memory and does not guarantee a particular RSS reduction; measure the cost and result.
