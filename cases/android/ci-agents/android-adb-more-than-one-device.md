---
id: android-adb-more-than-one-device
title: "adb without -s fails with \"more than one device/emulator\" as soon as a second device or emulator is attached"
category: ci-agents
os: [android]
failure: hard-error
context: [agent, ci, script]
source: third-party
repro: historical
verified_on:
  - "android version-unrecorded · whiskerrs/whisker#906"
refs:
  - https://developer.android.com/tools/adb
  - https://github.com/whiskerrs/whisker/issues/906
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-adb-more-than-one-device]
  caused_by: [mechanism-adb-target-selection]
  mitigated_by: [workaround-pin-adb-serial]
  related_to: [case:ios-simctl-booted-picks-one-of-several]
---

# adb without -s fails with "more than one device/emulator" as soon as a second device or emulator is attached

## Symptom

A tool that runs plain `adb install`, `adb shell` or `adb reverse` works on a machine with
one phone and fails on a machine with a phone and an emulator, or two emulators:

```
adb: more than one device/emulator
```

whisker#906 hit it with a phone and an emulator connected and no way to pass a serial.

## Repro

Documented in the adb guide and reported in whisker#906 (not run here: no Android SDK on this
machine). With two entries in `adb devices`, run any device command without a target.

## Cause

adb needs exactly one target. With several attached and no `-s`, `-d`, `-e`, `-t` or
`ANDROID_SERIAL`, it refuses instead of guessing (adb guide, "Send commands to a specific
device").

## Workaround

Resolve the serial once (`adb devices`, or the emulator you started) and pass `-s <serial>` to
every adb call, or set `ANDROID_SERIAL` for the process; `-s` overrides it. `-d` and `-e` only
help when there is exactly one hardware device or one emulator. When several are attached
and none was chosen, list them and ask, rather than surfacing adb's raw error.
