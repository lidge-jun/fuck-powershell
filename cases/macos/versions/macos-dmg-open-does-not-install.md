---
id: macos-dmg-open-does-not-install
title: "Opening a macOS DMG does not replace the installed application"
category: versions
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos arm64 version-unrecorded · goat-si/goat#4105"
refs:
  - https://github.com/goat-si/goat/issues/4105
ontology:
  affects: [env-macos]
  caused_by: [mechanism-macos-dmg-open-does-not-install]
---

# Opening a macOS DMG does not replace the installed application

## Symptom

OBSERVED: four update attempts logged that a verified installer had launched and quit the app; the installed bundle remained on the old version. After the first attempt the host stayed down until a manual relaunch. The report identifies the artifact as a DMG; the logs do not independently establish that the image mounted.

## Repro

Not run here: with an app distributed in a DMG, open the image and inspect the version of the existing application in `/Applications`; opening alone does not copy the app into place.

## Cause

Opening a disk image mounts or exposes its contents; it does not itself replace an installed bundle or relaunch the application. INFERRED for this incident: the open call did not complete an install. The updater treated a successful open as a completed installer launch.

## Workaround

A follow-up says the machine was manually moved to the target version; it does not specify the procedure. An updater should perform or guide the actual install, verify the installed version, and arrange a relaunch; opening a DMG alone does not prove success.
