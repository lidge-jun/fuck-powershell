---
id: macos-host-statistics-cpu-rate-limit
title: "Short host_statistics samples can repeat CPU counters and yield no utilization"
category: processes
os: [macos]
failure: silent
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@274ad5da73"
refs:
  - https://github.com/goat-si/goat/commit/274ad5da736982e2d58467571fd3ba02553f0348
  - https://github.com/goat-si/goat/blob/274ad5da736982e2d58467571fd3ba02553f0348/crates/goat2-host/src/pressure.rs#L697-L715
ontology:
  affects: [env-macos]
  caused_by: [mechanism-macos-host-statistics-cpu-rate-limit]
  mitigated_by: [workaround-macos-host-statistics-cpu-rate-limit]
---

# Short host_statistics samples can repeat CPU counters and yield no utilization

## Symptom

OBSERVED on a Mac: host CPU tick readings 200 ms apart were often identical and a utilization field was empty, in the reported sampler failure.

## Repro

Not run: call host_statistics with HOST_CPU_LOAD_INFO twice 200 ms apart and compare tick counters; repeat under load and across calls from other processes.

## Cause

INFERRED by the change: machine-wide rate limiting returns cached host_statistics counters. With zero total tick delta, a utilization ratio is undefined.

## Workaround

Sample per-CPU PROCESSOR_CPU_LOAD_INFO with host_processor_info and sum counters, using wrapping 32-bit differences. Treat a zero delta as unavailable rather than zero load.
