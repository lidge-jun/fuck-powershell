---
title: "A newly installed macOS watch can miss an immediate change"
description: "OBSERVED: on macOS with Node 24.22 and 14 parallel Vitest runs, an issue reports 292 missed events in 300 runs when a child created a milestone file immediately after fs.watch and an existence check. A separate live VCS…"
fp: {"id":"macos-fsevents-startup-race","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#524"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-fsevents-start-gap","label":"fsevents start gap"}],"fixes":[{"id":"workaround-probe-watcher-readiness","label":"probe watcher readiness"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/524","label":"goat-si/goat#524"},{"url":"https://github.com/goat-si/goat/commit/0ec71851b767da3a37b86579555d285354c3a580","label":"goat-si/goat@0ec71851b7"},{"url":"https://github.com/goat-si/goat/blob/0ec71851b767da3a37b86579555d285354c3a580/crates/goat2-host-forge/src/forge/vcs_broadcaster_tests.rs#L28-L65","label":"goat-si/goat: crates/goat2-host-forge/src/forge/vcs_broadcaster_tests.rs"}],"summary":"OBSERVED: on macOS with Node 24.22 and 14 parallel Vitest runs, an issue reports 292 missed events in 300 runs when a child created a milestone file immediately after fs.watch and an existence check. A separate live VCS…","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-fsevents-startup-race.md","related":[]}
---

## Symptom

OBSERVED: on macOS with Node 24.22 and 14 parallel Vitest runs, an issue reports 292 missed events in 300 runs when a child created a milestone file immediately after `fs.watch` and an existence check. A separate live VCS test reported empty updates after 30 seconds and a frame timeout after 10 seconds; the commit attributes this to a startup gap.

## Repro

The issue's reported experiment watches a directory, checks whether the milestone exists once, then has a child create it immediately; count timeouts across repeated runs under load. A file may be created between the check and a working event stream. This lane did not independently run the experiment.

## Cause

INFERRED: installing the watch and checking existence do not prove callbacks are already being delivered; a creation between those operations and delivery readiness can be missed. The commit says `FSEventStreamStart` returns before the new stream delivers; the issue's measurement does not isolate every internal cause.

## Workaround

For tests, create distinct probe files and wait with a deadline until raw callbacks arrive before the real action, as in the cited commit. For milestone coordination prefer an explicit pipe or socket; where events are hints, recheck state and use bounded polling or reconciliation. A probe is not a guarantee of all subsequent delivery.

## Sources

- [goat-si/goat#524](https://github.com/goat-si/goat/issues/524)
- [goat-si/goat@0ec71851b7](https://github.com/goat-si/goat/commit/0ec71851b767da3a37b86579555d285354c3a580)
- [goat-si/goat: crates/goat2-host-forge/src/forge/vcs_broadcaster_tests.rs](https://github.com/goat-si/goat/blob/0ec71851b767da3a37b86579555d285354c3a580/crates/goat2-host-forge/src/forge/vcs_broadcaster_tests.rs#L28-L65)
