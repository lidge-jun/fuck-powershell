---
title: "Changing a macOS watch set can leave a gap in events"
description: "OBSERVED: source comments state that notify 8.2 restarts its FSEvents stream from now when its watched set changes. A test simulates a lossy backend and checks subscribers are told to reread their open folders; it does…"
fp: {"id":"macos-fsevents-watch-set-restart","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · source and simulated backend describe loss"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-fsevents-watch-restart","label":"fsevents watch restart"}],"fixes":[{"id":"workaround-watch-reconcile-after-restart","label":"watch reconcile after restart"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/f0d7a58c5b223992ed1196f658a1bb9a76725337","label":"goat-si/goat@f0d7a58c5b"},{"url":"https://github.com/goat-si/goat/blob/f0d7a58c5b223992ed1196f658a1bb9a76725337/crates/goat2-host/src/files/watch.rs#L31-L37","label":"goat-si/goat: crates/goat2-host/src/files/watch.rs"},{"url":"https://github.com/goat-si/goat/blob/1e088078699dddce543fab0cac3a293ceecfb0bf/crates/goat2-host/src/files/tests.rs#L834-L878","label":"goat-si/goat: crates/goat2-host/src/files/tests.rs"}],"summary":"OBSERVED: source comments state that notify 8.2 restarts its FSEvents stream from now when its watched set changes. A test simulates a lossy backend and checks subscribers are told to reread their open folders; it does…","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-fsevents-watch-set-restart.md","related":[]}
---

## Symptom

OBSERVED: source comments state that notify 8.2 restarts its FSEvents stream from now when its watched set changes. A test simulates a lossy backend and checks subscribers are told to reread their open folders; it does not measure a lost macOS event.

## Repro

INFERRED experiment, not run here: on macOS with notify 8.2, watch directory A, repeatedly add and remove directory B while another process changes A, and compare reported events with a durable record of writes. Timing-dependent loss is not guaranteed.

## Cause

INFERRED from the backend description: restarting a stream from the current point creates an interval in which an update can fail to reach the consumer, leaving its cached state stale.

## Workaround

After watch-set changes, reread affected watched folders, as the cited hub does. Batch registrations where possible and distinguish reconciliation after a known restart from a backend-reported overflow. Account for changes that occur during the scan as well.

## Sources

- [goat-si/goat@f0d7a58c5b](https://github.com/goat-si/goat/commit/f0d7a58c5b223992ed1196f658a1bb9a76725337)
- [goat-si/goat: crates/goat2-host/src/files/watch.rs](https://github.com/goat-si/goat/blob/f0d7a58c5b223992ed1196f658a1bb9a76725337/crates/goat2-host/src/files/watch.rs#L31-L37)
- [goat-si/goat: crates/goat2-host/src/files/tests.rs](https://github.com/goat-si/goat/blob/1e088078699dddce543fab0cac3a293ceecfb0bf/crates/goat2-host/src/files/tests.rs#L834-L878)
