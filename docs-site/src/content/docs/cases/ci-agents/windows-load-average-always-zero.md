---
title: "Node load averages on Windows are zero even when the host is busy"
description: "A cross-platform monitor reads Node's os.loadavg() and displays zero as if it were a measured idle load. On Windows Node returns [0, 0, 0] because Unix-style load averages are unavailable; the numbers do not establish…"
fp: {"id":"windows-load-average-always-zero","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-load-average-unavailable","label":"windows load average unavailable"}],"fixes":[{"id":"workaround-report-load-unavailable","label":"report load unavailable"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/d7bc3a2f49f0f8dd9d5441f2ee4f0377367bcd91","label":"goat-si/goat@d7bc3a2f49"},{"url":"https://github.com/goat-si/goat/blob/d7bc3a2f49f0f8dd9d5441f2ee4f0377367bcd91/apps/server/src/observability/EventLoopMonitor.ts#L99-L104","label":"goat-si/goat: apps/server/src/observability/EventLoopMonitor.ts"},{"url":"https://github.com/goat-si/goat/commit/d9db072c6ef85d5b6347396e83a8ce29e494caae","label":"goat-si/goat@d9db072c6e"},{"url":"https://github.com/goat-si/goat/blob/d9db072c6ef85d5b6347396e83a8ce29e494caae/crates/goat2-fleet/src/placement.rs#L368-L376","label":"goat-si/goat: crates/goat2-fleet/src/placement.rs"},{"url":"https://nodejs.org/api/os.html#osloadavg","label":"nodejs.org/api/os.html#osloadavg"}],"summary":"A cross-platform monitor reads Node's os.loadavg() and displays zero as if it were a measured idle load. On Windows Node returns [0, 0, 0] because Unix-style load averages are unavailable; the numbers do not establish…","fixAnchor":"workaround","src":"cases/windows/ci-agents/windows-load-average-always-zero.md","related":[]}
---

## Symptom

A cross-platform monitor reads Node's `os.loadavg()` and displays zero as if it were a measured idle load. On Windows Node returns `[0, 0, 0]` because Unix-style load averages are unavailable; the numbers do not establish that the CPU is idle.

OBSERVED in source: GOAT's event-loop monitor comments that Windows has no load average and reports 0, and omits its one-minute value when zero. A separate fleet placement change says it ranks hosts without load averages by CPU busy share instead of a fixed 0.5. The latter is a different Rust path; the diffs do not document a Windows measurement or demonstrate that zero caused an actual bad placement.

## Repro

On Windows with Node, run:

```powershell
node -e 'console.log(require("node:os").loadavg())'
```

INFERRED expected result: `[ 0, 0, 0 ]`. Run again while another workload uses CPU: the result still does not measure that workload. This example has not been run on Windows here. Node documents the Windows result at the linked API reference.

## Cause

Node exposes the Unix load-average API on Windows but returns zeros where the metric is unavailable. A consumer that interprets those zeros as real measurements loses the distinction between unavailable and idle. Unix load average describes runnable and waiting work over time; CPU busy percentage is a different quantity.

## Workaround

Mark the load average unavailable on Windows based on the platform, rather than replacing every zero on every OS: a zero can be a real value elsewhere. If placement or monitoring needs a load signal, collect CPU utilization over a defined interval and label it separately; choose thresholds for that metric instead of assuming it is equivalent to load average. GOAT's placement code uses CPU busy as a fallback, while keeping the displayed load absent.

## Verification note

NOT RUN: Windows reproduction. The source comments and code are historical evidence; no fresh Windows run or quantitative busy-host measurement was performed.

## Sources

- [goat-si/goat@d7bc3a2f49](https://github.com/goat-si/goat/commit/d7bc3a2f49f0f8dd9d5441f2ee4f0377367bcd91)
- [goat-si/goat: apps/server/src/observability/EventLoopMonitor.ts](https://github.com/goat-si/goat/blob/d7bc3a2f49f0f8dd9d5441f2ee4f0377367bcd91/apps/server/src/observability/EventLoopMonitor.ts#L99-L104)
- [goat-si/goat@d9db072c6e](https://github.com/goat-si/goat/commit/d9db072c6ef85d5b6347396e83a8ce29e494caae)
- [goat-si/goat: crates/goat2-fleet/src/placement.rs](https://github.com/goat-si/goat/blob/d9db072c6ef85d5b6347396e83a8ce29e494caae/crates/goat2-fleet/src/placement.rs#L368-L376)
- [nodejs.org/api/os.html#osloadavg](https://nodejs.org/api/os.html#osloadavg)
