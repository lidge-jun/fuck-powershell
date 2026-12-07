---
title: "Freed glibc heap pages can remain resident until trimmed"
description: "OBSERVED on Linux: after unloading a model, the probe recorded RSS of 355–469 MB until malloctrim(0) reduced it to 67 MB. This is a probe measurement, not a whole-host before-and-after result."
fp: {"id":"linux-glibc-freed-memory-retained","category":"processes","os":["linux"],"versions":null,"applies":{"libc":[{"name":"glibc","range":null}]},"appliesSummary":"linux · libc glibc","verifiedOn":["linux kernel=6.12 glibc 2.39 · goat-si/goat@53accadd75"],"failure":"silent","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-glibc-retains-free-heap","label":"glibc retains free heap"}],"fixes":[{"id":"workaround-trim-released-glibc-heap","label":"trim released glibc heap"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432","label":"goat-si/goat@53accadd75"},{"url":"https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L1-L29","label":"goat-si/goat: docs/lanes/goat2_perf_host_memory.md"},{"url":"https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L42-L46","label":"goat-si/goat: docs/lanes/goat2_perf_host_memory.md"},{"url":"https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17","label":"goat-si/goat: crates/goat2-host-kit/src/heap.rs"},{"url":"https://man7.org/linux/man-pages/man3/malloc_trim.3.html","label":"man7.org/linux/man-pages/man3/malloc_trim.3.html"}],"summary":"OBSERVED on Linux: after unloading a model, the probe recorded RSS of 355–469 MB until malloctrim(0) reduced it to 67 MB. This is a probe measurement, not a whole-host before-and-after result.","fixAnchor":"workaround","src":"cases/linux/processes/linux-glibc-freed-memory-retained.md","related":[]}
---

## Symptom

OBSERVED on Linux: after unloading a model, the probe recorded RSS of 355–469 MB until `malloc_trim(0)` reduced it to 67 MB. This is a probe measurement, not a whole-host before-and-after result.

## Repro

Not run here. The linked probe runs the real model code and reports `/proc/self/status` RSS before and after unload; compare with `PROBE_TRIM=1` as described in its documentation. The exact workload and allocator state matter.

## Cause

INFERRED: freed allocations can stay in glibc arenas for reuse instead of immediately returning all pages to the kernel. High RSS alone does not establish a live-object leak.

## Workaround

Release the large live objects first, then consider `malloc_trim(0)` at an infrequent release point on Linux glibc. It only attempts to return free memory and does not guarantee a particular RSS reduction; measure the cost and result.

## Sources

- [goat-si/goat@53accadd75](https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432)
- [goat-si/goat: docs/lanes/goat2_perf_host_memory.md](https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L1-L29)
- [goat-si/goat: docs/lanes/goat2_perf_host_memory.md](https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/docs/lanes/goat2_perf_host_memory.md#L42-L46)
- [goat-si/goat: crates/goat2-host-kit/src/heap.rs](https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17)
- [man7.org/linux/man-pages/man3/malloc_trim.3.html](https://man7.org/linux/man-pages/man3/malloc_trim.3.html)
