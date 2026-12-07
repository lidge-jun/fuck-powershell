---
title: "Host available memory can overstate a cgroup allocation budget"
description: "OBSERVED on a Linux KVM VM: host MemAvailable was 12.4 GB while a cgroup working-set estimate left 4.7 GB under a 15.7 GB limit. The estimate counted active file cache as used and is not a precise allocation limit."
fp: {"id":"linux-cgroup-memory-availability","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@8dcff9fd71"],"failure":"silent","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-cgroup-memory-limit","label":"cgroup memory limit"}],"fixes":[{"id":"workaround-measure-cgroup-headroom","label":"measure cgroup headroom"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8dcff9fd7166df5047d5277511d258728e1b516a","label":"goat-si/goat@8dcff9fd71"},{"url":"https://github.com/goat-si/goat/blob/8dcff9fd7166df5047d5277511d258728e1b516a/docs/lanes/goat2_fleet_macos_memory_pressure.md#L119-L139","label":"goat-si/goat: docs/lanes/goat2_fleet_macos_memory_pressure.md"},{"url":"https://docs.kernel.org/admin-guide/cgroup-v2.html#memory-interface-files","label":"docs.kernel.org/admin-guide/cgroup-v2.html#memory-interface-files"}],"summary":"OBSERVED on a Linux KVM VM: host MemAvailable was 12.4 GB while a cgroup working-set estimate left 4.7 GB under a 15.7 GB limit. The estimate counted active file cache as used and is not a precise allocation limit.","fixAnchor":"workaround","src":"cases/linux/processes/linux-cgroup-memory-availability.md","related":[]}
---

## Symptom

OBSERVED on a Linux KVM VM: host `MemAvailable` was 12.4 GB while a cgroup working-set estimate left 4.7 GB under a 15.7 GB limit. The estimate counted active file cache as used and is not a precise allocation limit.

## Repro

Not run here. In a cgroup v2 environment compare `/proc/meminfo`'s `MemAvailable` with the applicable cgroup's `memory.max`, `memory.current`, `memory.stat` and `memory.pressure`; resolve the process membership and cgroup mount first.

## Cause

INFERRED: machine-wide memory availability does not encode each cgroup's hierarchical limit or its memory pressure. Reclaimable cache makes simple limit-minus-usage calculations estimates, not guarantees.

## Workaround

Consider all limiting ancestor cgroups as well as machine availability; expose the estimated headroom and monitor cgroup PSI. Handle unlimited `max` and missing or inaccessible controller files explicitly.

## Sources

- [goat-si/goat@8dcff9fd71](https://github.com/goat-si/goat/commit/8dcff9fd7166df5047d5277511d258728e1b516a)
- [goat-si/goat: docs/lanes/goat2_fleet_macos_memory_pressure.md](https://github.com/goat-si/goat/blob/8dcff9fd7166df5047d5277511d258728e1b516a/docs/lanes/goat2_fleet_macos_memory_pressure.md#L119-L139)
- [docs.kernel.org/admin-guide/cgroup-v2.html#memory-interface-files](https://docs.kernel.org/admin-guide/cgroup-v2.html#memory-interface-files)
