---
title: "adb install rejects an APK marked testOnly with INSTALL_FAILED_TEST_ONLY unless you pass -t"
description: "for an APK that installs fine from Android Studio's Run button (servo#41910 with a debug build installed by adb install -r)."
fp: {"id":"android-install-failed-test-only","category":"permissions","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android version-unrecorded · servo/servo#41910"],"failure":"hard-error","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-install-failed-test-only","label":"install failed test only"}],"mechanisms":[{"id":"mechanism-android-testonly-install-flag","label":"android testonly install flag"}],"fixes":[{"id":"workaround-adb-install-allow-test","label":"adb install allow test"}],"unsafe":[],"refs":[{"url":"https://github.com/servo/servo/issues/41910","label":"servo/servo#41910"},{"url":"https://developer.android.com/tools/adb","label":"developer.android.com/tools/adb"},{"url":"https://developer.android.com/guide/topics/manifest/application-element","label":"developer.android.com/guide/topics/manifest/application-element"}],"summary":"for an APK that installs fine from Android Studio's Run button (servo#41910 with a debug build installed by adb install -r).","fixAnchor":"workaround","src":"cases/android/permissions/android-install-failed-test-only.md","related":[]}
---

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

## Sources

- [servo/servo#41910](https://github.com/servo/servo/issues/41910)
- [developer.android.com/tools/adb](https://developer.android.com/tools/adb)
- [developer.android.com/guide/topics/manifest/application-element](https://developer.android.com/guide/topics/manifest/application-element)
