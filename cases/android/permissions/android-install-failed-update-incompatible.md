---
id: android-install-failed-update-incompatible
title: "adb install -r fails with INSTALL_FAILED_UPDATE_INCOMPATIBLE when the installed copy was signed with another key, such as another machine's debug keystore"
category: permissions
os: [android]
failure: hard-error
context: [agent, ci, script]
source: third-party
repro: historical
verified_on:
  - "android 15 physical · n00ner/android_debug_tool#57"
refs:
  - https://github.com/n00ner/android_debug_tool/issues/57
  - https://github.com/brikell69/nookdevs/issues/181
  - https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/content/pm/PackageManager.java#1871
  - https://developer.android.com/studio/publish/app-signing
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-install-failed-update-incompatible]
  caused_by: [mechanism-package-signature-update-check]
  mitigated_by: [workaround-pin-debug-keystore]
  related_to: [case:android-install-failed-test-only]
---

# adb install -r fails with INSTALL_FAILED_UPDATE_INCOMPATIBLE when the installed copy was signed with another key, such as another machine's debug keystore

## Symptom

Reinstalling a build over the one already on the device fails (android_debug_tool#57, Android
15; file and package names replaced with placeholders):

```
adb: failed to install app-debug.apk:
Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE: Existing package com.example.app
signatures do not match newer version; ignoring!]
```

In android_debug_tool#57 each branch shipped its own build of a test APK, signed with
different keys because the build did not pin a keystore; switching branches and reinstalling
hit this error. The issue expects the same with the same source built on two machines or
checkouts, for the same reason. A script that reads only the last line of adb's output
(`| tail -1`) misses the failure, the old build stays installed, and later steps test the
stale app; the issue lost two validation runs to empty results this way.

## Repro

Reported in android_debug_tool#57 and nookdevs#181 (not run here: no Android SDK on this
machine). The general shape, two builds of one package signed with different debug keystores:

```
adb install app-from-machine-a.apk
adb install -r app-from-machine-b.apk   # Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE ...]
```

## Cause

An update must be signed with the same certificate as the installed package. The package
manager reports `INSTALL_FAILED_UPDATE_INCOMPATIBLE` "if a previously installed package of the
same name has a different signature than the new package (and the old package's data was not
removed)" (PackageManager.java, lines 1871-1879 at android-14.0.0_r1). `-r` only allows
replacing; it does not relax the signature check. Debug builds are signed with a debug
keystore that is created on each machine the first time (`$HOME/.android/debug.keystore`, per
the app-signing guide), so two machines or a fresh CI runner produce incompatible "identical"
builds.

## Workaround

Commit or provision one debug keystore for the project and point the debug signing config at
it, so every machine and CI runner signs the same way. When a mismatch happens anyway,
`adb uninstall <package>` and install again; that deletes the app's data, so do it on purpose,
not as a silent retry. Check adb's exit status and the whole output for `Failure [` instead of
the last line.
