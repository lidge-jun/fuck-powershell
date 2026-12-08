---
title: "a keyguard check misses a screen that is off when the lock screen is set to None; check wakefulness too"
description: "An agent decides whether a device is ready by checking the lock screen: \"keyguard not showing\" means go ahead. On a test device whose screen lock is set to None, the screen goes off after the timeout, the keyguard check…"
fp: {"id":"android-keyguard-check-misses-screen-off","category":"services","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android not-observed · AOSP KeyguardViewMediator.java and PowerManagerService.java at android-14.0.0_r1"],"failure":"silent","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[],"mechanisms":[{"id":"mechanism-keyguard-skipped-without-lockscreen","label":"keyguard skipped without lockscreen"}],"fixes":[{"id":"workaround-check-wakefulness","label":"check wakefulness"}],"unsafe":[],"refs":[{"url":"https://developer.android.com/reference/android/app/KeyguardManager#isKeyguardLocked()","label":"developer.android.com/reference/android/app/KeyguardManager#isKeyguardLocked()"},{"url":"https://developer.android.com/reference/android/os/PowerManager#isInteractive()","label":"developer.android.com/reference/android/os/PowerManager#isInteractive()"},{"url":"https://developer.android.com/reference/android/view/KeyEvent#KEYCODE_WAKEUP","label":"developer.android.com/reference/android/view/KeyEvent#KEYCODE_WAKEUP"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/packages/SystemUI/src/com/android/systemui/keyguard/KeyguardViewMediator.java#2205","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/packages/SystemUI/src/com/android/systemui/keyguard/KeyguardViewMediator.java#2205"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/services/core/java/com/android/server/power/PowerManagerService.java#4540","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/services/core/java/com/android/server/power/PowerManagerService.java#4540"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/os/PowerManagerInternal.java#35","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/os/PowerManagerInternal.java#35"}],"summary":"An agent decides whether a device is ready by checking the lock screen: \"keyguard not showing\" means go ahead. On a test device whose screen lock is set to None, the screen goes off after the timeout, the keyguard check…","fixAnchor":"workaround","src":"cases/android/services/android-keyguard-check-misses-screen-off.md","related":[]}
---

## Symptom

An agent decides whether a device is ready by checking the lock screen: "keyguard not showing"
means go ahead. On a test device whose screen lock is set to None, the screen goes off after
the timeout, the keyguard check still says "unlocked", and taps and screenshots go to a dark,
non-interactive device (taps do nothing, captures are black).

## Repro

From AOSP source and the platform reference (not run here: no Android device on this machine).
On a device with Screen lock = None, let the screen time out, then:

```
adb shell dumpsys power | grep mWakefulness=   # mWakefulness=Asleep (or Dozing)
```

while a keyguard-based check (KeyguardManager.isKeyguardLocked, or the keyguard state your tool
reads from dumpsys) reports no lock screen.

## Cause

The keyguard and the screen are separate states. `isKeyguardLocked` describes "a logical state
of the UI, regardless of whether the screen happens to be on"; on a device with a lock screen,
it starts showing as the screen turns off, which is why a keyguard check usually also catches
screen-off. With the lock screen disabled, SystemUI does not show it: `doKeyguardLocked`
returns early with "not showing because lockscreen is off" unless the SIM is PIN-locked, or
absent or permanently disabled while the device requires a SIM, or the caller forces the
keyguard (`!lockedOrMissing && !forceShow`, KeyguardViewMediator.java, lines 2188-2208 at
android-14.0.0_r1). Whether the device can take input is the power state:
`PowerManager.isInteractive` is false "when it is dozing or asleep", and `dumpsys power`
prints it as `mWakefulness=` (PowerManagerService.java, lines 4540-4541) with the values
Asleep, Awake, Dreaming and Dozing (PowerManagerInternal.java, lines 35-68).

## Workaround

Check both: wakefulness (`dumpsys power`, `mWakefulness=Awake`, or `isInteractive()` from
instrumentation) and the keyguard. Wake with `input keyevent KEYCODE_WAKEUP`, which "has no
effect if the device is already awake", rather than `KEYCODE_POWER`, which turns an awake
screen off. On test devices, raise the screen timeout or enable Stay awake in Developer options
instead of relying on the lock-screen state.

## Sources

- [developer.android.com/reference/android/app/KeyguardManager#isKeyguardLocked()](https://developer.android.com/reference/android/app/KeyguardManager#isKeyguardLocked())
- [developer.android.com/reference/android/os/PowerManager#isInteractive()](https://developer.android.com/reference/android/os/PowerManager#isInteractive())
- [developer.android.com/reference/android/view/KeyEvent#KEYCODE_WAKEUP](https://developer.android.com/reference/android/view/KeyEvent#KEYCODE_WAKEUP)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/packages/SystemUI/src/com/android/systemui/keyguard/KeyguardViewMediator.java#2205](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/packages/SystemUI/src/com/android/systemui/keyguard/KeyguardViewMediator.java#2205)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/services/core/java/com/android/server/power/PowerManagerService.java#4540](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/services/core/java/com/android/server/power/PowerManagerService.java#4540)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/os/PowerManagerInternal.java#35](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-14.0.0_r1/core/java/android/os/PowerManagerInternal.java#35)
