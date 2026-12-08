---
id: android-sdk-root-and-home-disagree
title: "the Android Gradle plugin refuses to build when ANDROID_HOME and the deprecated ANDROID_SDK_ROOT point at different SDKs"
category: env-paths
os: [android]
applies:
  env: [ci]
failure: hard-error
context: [ci]
source: third-party
repro: historical
verified_on:
  - "android version-unrecorded ci · gluonhq/substrate#1237"
refs:
  - https://github.com/gluonhq/substrate/issues/1237
  - https://developer.android.com/tools/variables
ontology:
  affects: [env-android]
  manifests_as: [error-sdk-location-conflict]
  caused_by: [mechanism-android-sdk-env-consistency-check]
  mitigated_by: [workaround-android-home-only]
---

# the Android Gradle plugin refuses to build when ANDROID_HOME and the deprecated ANDROID_SDK_ROOT point at different SDKs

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
