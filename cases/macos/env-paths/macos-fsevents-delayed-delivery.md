---
id: macos-fsevents-delayed-delivery
title: "macOS filesystem notifications can arrive after short test deadlines"
category: env-paths
os: [macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@1e08807869"
refs:
  - https://github.com/goat-si/goat/commit/1e088078699dddce543fab0cac3a293ceecfb0bf
  - https://github.com/goat-si/goat/commit/da0d7d0e4352656b7617a11294bec5693e14b19b
ontology:
  affects: [env-macos]
  manifests_as: [error-watch-timeout]
  caused_by: [mechanism-fsevents-delayed-delivery]
  mitigated_by: [workaround-bounded-watch-reconciliation]
---

# macOS filesystem notifications can arrive after short test deadlines

## Symptom

OBSERVED: a GOAT commit reports append notification delivery at 6 seconds and 19 seconds to a plain C FSEvents client on a Mac, and no delivery within 60 seconds on another attempt. Another reports delivery after a five-second test deadline on the same loaded machine. The version and exact standalone client are not recorded.

## Repro

On a macOS machine under load, watch a directory using FSEvents, append to an existing file, and measure time until its callback with a generous external timeout. Repeat and record system load. This sketch was not independently run here; delay is workload-dependent.

## Cause

INFERRED: asynchronous event delivery and a fixed short test deadline can produce a timeout even when the change is eventually reported. The evidence does not establish the specific scheduling cause or a universal delivery bound.

## Workaround

Wait for the expected state with a bounded, sufficiently generous deadline and report the measured delay on failure. Reconcile current filesystem state when timely notifications are essential. The cited project increased its deadline, then marked the real-event test ignored by default on macOS; neither step guarantees delivery.
