---
title: "the Android Gradle plugin refuses to build when ANDROID_HOME and the deprecated ANDROID_SDK_ROOT point at different SDKs"
description: "A build that sets ANDROIDHOME to its own SDK fails on a hosted runner:"
fp: {"id":"android-sdk-root-and-home-disagree","category":"env-paths","os":["android"],"versions":null,"applies":{"env":["ci"]},"appliesSummary":"android · env ci","verifiedOn":["android version-unrecorded ci · gluonhq/substrate#1237"],"failure":"hard-error","context":["ci"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[],"failsAs":[{"id":"error-sdk-location-conflict","label":"sdk location conflict"}],"mechanisms":[{"id":"mechanism-android-sdk-env-consistency-check","label":"android sdk env consistency check"}],"fixes":[{"id":"workaround-android-home-only","label":"android home only"}],"unsafe":[],"refs":[{"url":"https://github.com/gluonhq/substrate/issues/1237","label":"gluonhq/substrate#1237"},{"url":"https://developer.android.com/tools/variables","label":"developer.android.com/tools/variables"}],"summary":"A build that sets ANDROIDHOME to its own SDK fails on a hosted runner:","fixAnchor":"workaround","src":"cases/android/env-paths/android-sdk-root-and-home-disagree.md","related":[]}
---

## Symptom

A build that sets `ANDROID_HOME` to its own SDK fails on a hosted runner:

```
> Several environment variables and/or system properties contain different paths to the SDK.
  Please correct and use only one way to inject the SDK location.
  ANDROID_HOME: /home/runner/.gluon/substrate/Android
  ANDROID_SDK_ROOT: /usr/local/lib/android/sdk
  It is recommended to use ANDROID_HOME as other methods are deprecated
```

(gluonhq/substrate#1237, GitHub Actions ubuntu-22.04.)

## Repro

Reported in substrate#1237 (not run here: no Android SDK on this machine). Set `ANDROID_HOME`
and `ANDROID_SDK_ROOT` to two different directories and run any Gradle task that resolves the
SDK.

## Cause

Android's environment-variable reference: `ANDROID_SDK_ROOT` "is deprecated. If you continue to
use it, Android Studio and the Android Gradle plugin will check that the old and new variables
are consistent." The hosted runner in substrate#1237 presets `ANDROID_SDK_ROOT` to its bundled
SDK, so a job that points only `ANDROID_HOME` elsewhere creates the mismatch.

## Workaround

Set `ANDROID_HOME` and either unset `ANDROID_SDK_ROOT` or set it to the same path in the same
step. Avoid a third source (`sdk.dir` in `local.properties`) that disagrees with them.

## Sources

- [gluonhq/substrate#1237](https://github.com/gluonhq/substrate/issues/1237)
- [developer.android.com/tools/variables](https://developer.android.com/tools/variables)
