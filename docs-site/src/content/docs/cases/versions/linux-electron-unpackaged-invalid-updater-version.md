---
title: "An unpackaged Linux Electron app can fail when the updater reads version 0.0"
description: "OBSERVED on Ubuntu 24.04 x64 X11: a bare Electron development launch exited with App version is not a valid semver version: \"0.0\"; its launcher restarted 33 times in 20 seconds."
fp: {"id":"linux-electron-unpackaged-invalid-updater-version","category":"versions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux Ubuntu 24.04 x64 X11 · goat-si/goat#1543"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-electron-updater-invalid-version","label":"electron updater invalid version"}],"mechanisms":[{"id":"mechanism-electron-updater-invalid-dev-version","label":"electron updater invalid dev version"}],"fixes":[{"id":"workaround-gate-updater-before-access","label":"gate updater before access"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1543","label":"goat-si/goat#1543"},{"url":"https://github.com/goat-si/goat/issues/1545","label":"goat-si/goat#1545"},{"url":"https://github.com/goat-si/goat/pull/1544","label":"goat-si/goat#1544"}],"summary":"OBSERVED on Ubuntu 24.04 x64 X11: a bare Electron development launch exited with App version is not a valid semver version: \"0.0\"; its launcher restarted 33 times in 20 seconds.","fixAnchor":"workaround","src":"cases/linux/versions/linux-electron-unpackaged-invalid-updater-version.md","related":[]}
---

## Symptom

OBSERVED on Ubuntu 24.04 x64 X11: a bare Electron development launch exited with `App version is not a valid semver version: "0.0"`; its launcher restarted 33 times in 20 seconds.

## Repro

Historical procedure, not rerun here: launch a Linux Electron main script without a nearby package manifest and access electron-updater's `autoUpdater` during startup. In the reported project, `DISPLAY=<display> vp run dev:desktop` triggered the failure.

## Cause

The reported bare script had no adjacent `package.json`, and Electron reported `0.0`. Accessing the lazy updater getter constructed Linux's `AppImageUpdater`; its base constructor rejected that value as invalid semver. A separate review identified that setting a mock feed before a disabled-updates guard can construct the same updater too; that path was inferred, not independently reproduced in the report.

## Workaround

The fix delayed constructing the updater until first use, after the disabled-updates guard. On Linux the development app then opened without the semver error. The mock-feed setup still ran before the guard and remained a separate unresolved path; gate that access too, or supply a valid semver version. A packaged AppImage update against a real feed was not tested.

## Sources

- [goat-si/goat#1543](https://github.com/goat-si/goat/issues/1543)
- [goat-si/goat#1545](https://github.com/goat-si/goat/issues/1545)
- [goat-si/goat#1544](https://github.com/goat-si/goat/pull/1544)
