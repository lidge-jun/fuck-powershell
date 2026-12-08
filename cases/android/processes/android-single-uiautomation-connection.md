---
id: android-single-uiautomation-connection
title: "Android allows one UiAutomation connection per device, so uiautomator and a running automation server fail with \"already registered\""
category: processes
os: [android]
failure: hard-error
context: [agent, ci]
source: third-party
repro: historical
verified_on:
  - "android 6.0.1 · xiaocong/uiautomator#218"
  - "android version-unrecorded · kobiton/automate#120"
refs:
  - https://github.com/xiaocong/uiautomator/issues/218
  - https://github.com/kobiton/automate/issues/120
  - https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/services/accessibility/java/com/android/server/accessibility/UiAutomationManager.java
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-uiautomation-already-registered]
  caused_by: [mechanism-single-uiautomation-connection]
  mitigated_by: [workaround-single-uiautomation-owner]
---

# Android allows one UiAutomation connection per device, so uiautomator and a running automation server fail with "already registered"

## Symptom

`adb shell uiautomator dump`, a UI Automator test, or an instrumentation test that calls
`getUiAutomation()` dies with:

```
java.lang.IllegalStateException: UiAutomationService android.accessibilityservice.IAccessibilityServiceClient$Stub$Proxy@...already registered!
```

while another automation process holds the device (uiautomator#218 on Android 6.0.1;
kobiton/automate#120 with a connection already registered on an idle device).

## Repro

Reported in the cited issues (not run here: no Android SDK on this machine). Start one
UiAutomation client (an automation server, or a long `uiautomator` run), then start a second
(`adb shell uiautomator dump` or `am instrument` with a UiAutomation-using test).

## Cause

The system accessibility service keeps a single UI test automation service. AOSP's
`UiAutomationManager` throws `IllegalStateException("UiAutomationService ... already
registered!")` when one is already registered. Every UiAutomation client (UiAutomator,
`uiautomator dump`, Espresso screenshot rules, `GrantPermissionRule`) needs that one slot.

## Workaround

Give the device one UiAutomation owner per session: route dumps and gestures through the
automation server you already run instead of shelling out to `uiautomator dump`, or stop that
server (and wait for its process to exit) before running instrumentation that needs
UiAutomation. Check `adb shell dumpsys accessibility` for a live `Ui Automation` connection
when the error appears with nothing obviously running.
