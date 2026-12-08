---
id: android-install-failed-test-only
title: "adb install rejects an APK marked testOnly with INSTALL_FAILED_TEST_ONLY unless you pass -t"
category: permissions
os: [android]
failure: hard-error
context: [agent, ci, script]
source: third-party
repro: historical
verified_on:
  - "android version-unrecorded · servo/servo#41910"
refs:
  - https://github.com/servo/servo/issues/41910
  - https://developer.android.com/tools/adb
  - https://developer.android.com/guide/topics/manifest/application-element
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-install-failed-test-only]
  caused_by: [mechanism-android-testonly-install-flag]
  mitigated_by: [workaround-adb-install-allow-test]
---

# adb install rejects an APK marked testOnly with INSTALL_FAILED_TEST_ONLY unless you pass -t

## Symptom

```
adb: failed to install app.apk: Failure [INSTALL_FAILED_TEST_ONLY: Failed to install test-only apk. Did you forget to add -t?]
```

for an APK that installs fine from Android Studio's Run button (servo#41910 with a debug
build installed by `adb install -r`).

## Repro

Reported in servo#41910 and documented in the adb guide (not run here: no Android SDK on this
machine). Install an APK whose manifest has `android:testOnly="true"` with plain
`adb install`.

## Cause

`android:testOnly` marks an app as test-only; such an APK "only installs through adb" and
cannot be published. The package manager installs it only when the installer allows test
packages, which `adb install -t` (`pm install -t`) does. The adb guide notes Android Studio's
Run adds the attribute, and that APKs built with a developer preview SDK need `-t` too.

## Workaround

Pass `-t` when you deliberately install a development or test build
(`adb install -r -t app.apk`). For anything you distribute, build the artifact through the
release/bundle tasks so it does not carry `testOnly`, and check the manifest of the file you
ship.
