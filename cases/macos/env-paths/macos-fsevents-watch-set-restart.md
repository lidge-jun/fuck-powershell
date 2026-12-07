---
id: macos-fsevents-watch-set-restart
title: "Changing a macOS watch set can leave a gap in events"
category: env-paths
os: [macos]
failure: silent
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · source and simulated backend describe loss"
refs:
  - https://github.com/goat-si/goat/commit/f0d7a58c5b223992ed1196f658a1bb9a76725337
  - https://github.com/goat-si/goat/blob/f0d7a58c5b223992ed1196f658a1bb9a76725337/crates/goat2-host/src/files/watch.rs#L31-L37
  - https://github.com/goat-si/goat/blob/1e088078699dddce543fab0cac3a293ceecfb0bf/crates/goat2-host/src/files/tests.rs#L834-L878
ontology:
  affects: [env-macos]
  caused_by: [mechanism-fsevents-watch-restart]
  mitigated_by: [workaround-watch-reconcile-after-restart]
---

# Changing a macOS watch set can leave a gap in events

## Symptom

OBSERVED: source comments state that notify 8.2 restarts its FSEvents stream from now when its watched set changes. A test simulates a lossy backend and checks subscribers are told to reread their open folders; it does not measure a lost macOS event.

## Repro

INFERRED experiment, not run here: on macOS with notify 8.2, watch directory A, repeatedly add and remove directory B while another process changes A, and compare reported events with a durable record of writes. Timing-dependent loss is not guaranteed.

## Cause

INFERRED from the backend description: restarting a stream from the current point creates an interval in which an update can fail to reach the consumer, leaving its cached state stale.

## Workaround

After watch-set changes, reread affected watched folders, as the cited hub does. Batch registrations where possible and distinguish reconciliation after a known restart from a backend-reported overflow. Account for changes that occur during the scan as well.
