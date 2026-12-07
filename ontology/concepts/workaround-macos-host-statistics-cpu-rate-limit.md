---
id: workaround-macos-host-statistics-cpu-rate-limit
type: Workaround
label: "macos host statistics cpu rate limit"
---

## Definition

Sample per-CPU PROCESSOR_CPU_LOAD_INFO with host_processor_info and sum counters, using wrapping 32-bit differences. Treat a zero delta as unavailable rather than zero load.
