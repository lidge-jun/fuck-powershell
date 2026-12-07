---
title: "Short host_statistics samples can repeat CPU counters and yield no utilization"
description: "OBSERVED on a Mac: host CPU tick readings 200 ms apart were often identical and a utilization field was empty, in the reported sampler failure."
fp: {"id":"macos-host-statistics-cpu-rate-limit","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@274ad5da73"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-macos-host-statistics-cpu-rate-limit","label":"macos host statistics cpu rate limit"}],"fixes":[{"id":"workaround-macos-host-statistics-cpu-rate-limit","label":"macos host statistics cpu rate limit"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/274ad5da736982e2d58467571fd3ba02553f0348","label":"goat-si/goat@274ad5da73"},{"url":"https://github.com/goat-si/goat/blob/274ad5da736982e2d58467571fd3ba02553f0348/crates/goat2-host/src/pressure.rs#L697-L715","label":"goat-si/goat: crates/goat2-host/src/pressure.rs"}],"summary":"OBSERVED on a Mac: host CPU tick readings 200 ms apart were often identical and a utilization field was empty, in the reported sampler failure.","fixAnchor":"workaround","src":"cases/macos/processes/macos-host-statistics-cpu-rate-limit.md","related":[]}
---

## Symptom

OBSERVED on a Mac: host CPU tick readings 200 ms apart were often identical and a utilization field was empty, in the reported sampler failure.

## Repro

Not run: call host_statistics with HOST_CPU_LOAD_INFO twice 200 ms apart and compare tick counters; repeat under load and across calls from other processes.

## Cause

INFERRED by the change: machine-wide rate limiting returns cached host_statistics counters. With zero total tick delta, a utilization ratio is undefined.

## Workaround

Sample per-CPU PROCESSOR_CPU_LOAD_INFO with host_processor_info and sum counters, using wrapping 32-bit differences. Treat a zero delta as unavailable rather than zero load.

## Sources

- [goat-si/goat@274ad5da73](https://github.com/goat-si/goat/commit/274ad5da736982e2d58467571fd3ba02553f0348)
- [goat-si/goat: crates/goat2-host/src/pressure.rs](https://github.com/goat-si/goat/blob/274ad5da736982e2d58467571fd3ba02553f0348/crates/goat2-host/src/pressure.rs#L697-L715)
