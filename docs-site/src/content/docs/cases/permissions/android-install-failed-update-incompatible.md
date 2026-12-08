---
title: "adb install -r fails with INSTALL_FAILED_UPDATE_INCOMPATIBLE when the installed copy was signed with another key, such as another machine's debug keystore"
description: "Reinstalling a build over the one already on the device fails (androiddebugtool#57, Android 15; file and package names replaced with placeholders):"
fp: {"id":"android-install-failed-update-incompatible","category":"permissions","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android 15 physical · n00ner/android_debug_tool#57"],"failure":"hard-error","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-install-failed-update-incompatible","label":"install failed update incompatible"}],"mechanisms":[{"id":"mechanism-package-signature-update-check","label":"package signature update check"}],"fixes":[{"id":"workaround-pin-debug-keystore","label":"pin debug keystore"}],"unsafe":[],"refs":[{"url":"https://github.com/n00ner/android_debug_tool/issues/57","label":"n00ner/android_debug_tool#57"},{"url":"https://github.com/brikell69/nookdevs/issues/181","label":"brikell69/nookdevs#181"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/content/pm/PackageManager.java#1871","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/content/pm/PackageManager.java#1871"},{"url":"https://developer.android.com/studio/publish/app-signing","label":"developer.android.com/studio/publish/app-signing"}],"summary":"Reinstalling a build over the one already on the device fails (androiddebugtool#57, Android 15; file and package names replaced with placeholders):","fixAnchor":"workaround","src":"cases/android/permissions/android-install-failed-update-incompatible.md","related":[]}
---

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

## Sources

- [n00ner/android_debug_tool#57](https://github.com/n00ner/android_debug_tool/issues/57)
- [brikell69/nookdevs#181](https://github.com/brikell69/nookdevs/issues/181)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/content/pm/PackageManager.java#1871](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/content/pm/PackageManager.java#1871)
- [developer.android.com/studio/publish/app-signing](https://developer.android.com/studio/publish/app-signing)
