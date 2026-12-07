---
id: linux-electron-unpackaged-invalid-updater-version
title: "An unpackaged Linux Electron app can fail when the updater reads version 0.0"
category: versions
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 24.04 x64 X11 · goat-si/goat#1543"
refs:
  - https://github.com/goat-si/goat/issues/1543
  - https://github.com/goat-si/goat/issues/1545
  - https://github.com/goat-si/goat/pull/1544
ontology:
  affects: [env-linux]
  caused_by: [mechanism-electron-updater-invalid-dev-version]
  mitigated_by: [workaround-gate-updater-before-access]
  manifests_as: [error-electron-updater-invalid-version]
---

# An unpackaged Linux Electron app can fail when the updater reads version 0.0

## Symptom

OBSERVED on Ubuntu 24.04 x64 X11: a bare Electron development launch exited with `App version is not a valid semver version: "0.0"`; its launcher restarted 33 times in 20 seconds.

## Repro

Historical procedure, not rerun here: launch a Linux Electron main script without a nearby package manifest and access electron-updater's `autoUpdater` during startup. In the reported project, `DISPLAY=<display> vp run dev:desktop` triggered the failure.

## Cause

The reported bare script had no adjacent `package.json`, and Electron reported `0.0`. Accessing the lazy updater getter constructed Linux's `AppImageUpdater`; its base constructor rejected that value as invalid semver. A separate review identified that setting a mock feed before a disabled-updates guard can construct the same updater too; that path was inferred, not independently reproduced in the report.

## Workaround

The fix delayed constructing the updater until first use, after the disabled-updates guard. On Linux the development app then opened without the semver error. The mock-feed setup still ran before the guard and remained a separate unresolved path; gate that access too, or supply a valid semver version. A packaged AppImage update against a real feed was not tested.
