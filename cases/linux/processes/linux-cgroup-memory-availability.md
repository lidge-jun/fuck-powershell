---
id: linux-cgroup-memory-availability
title: "Host available memory can overstate a cgroup allocation budget"
category: processes
os: [linux]
failure: silent
context: [script, ci]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat@8dcff9fd71"
refs:
  - https://github.com/goat-si/goat/commit/8dcff9fd7166df5047d5277511d258728e1b516a
  - https://github.com/goat-si/goat/blob/8dcff9fd7166df5047d5277511d258728e1b516a/docs/lanes/goat2_fleet_macos_memory_pressure.md#L119-L139
  - https://docs.kernel.org/admin-guide/cgroup-v2.html#memory-interface-files
ontology:
  affects: [env-linux]
  caused_by: [mechanism-cgroup-memory-limit]
  mitigated_by: [workaround-measure-cgroup-headroom]
---

# Host available memory can overstate a cgroup allocation budget

## Symptom

OBSERVED on a Linux KVM VM: host `MemAvailable` was 12.4 GB while a cgroup working-set estimate left 4.7 GB under a 15.7 GB limit. The estimate counted active file cache as used and is not a precise allocation limit.

## Repro

Not run here. In a cgroup v2 environment compare `/proc/meminfo`'s `MemAvailable` with the applicable cgroup's `memory.max`, `memory.current`, `memory.stat` and `memory.pressure`; resolve the process membership and cgroup mount first.

## Cause

INFERRED: machine-wide memory availability does not encode each cgroup's hierarchical limit or its memory pressure. Reclaimable cache makes simple limit-minus-usage calculations estimates, not guarantees.

## Workaround

Consider all limiting ancestor cgroups as well as machine availability; expose the estimated headroom and monitor cgroup PSI. Handle unlimited `max` and missing or inaccessible controller files explicitly.
