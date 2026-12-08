---
title: "adb without -s fails with \\\"more than one device/emulator\\\" as soon as a second device or emulator is attached"
description: "A tool that runs plain adb install, adb shell or adb reverse works on a machine with one phone and fails on a machine with a phone and an emulator, or two emulators:"
fp: {"id":"android-adb-more-than-one-device","category":"ci-agents","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android version-unrecorded · whiskerrs/whisker#906"],"failure":"hard-error","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-adb-more-than-one-device","label":"adb more than one device"}],"mechanisms":[{"id":"mechanism-adb-target-selection","label":"adb target selection"}],"fixes":[{"id":"workaround-pin-adb-serial","label":"pin adb serial"}],"unsafe":[],"refs":[{"url":"https://developer.android.com/tools/adb","label":"developer.android.com/tools/adb"},{"url":"https://github.com/whiskerrs/whisker/issues/906","label":"whiskerrs/whisker#906"}],"summary":"A tool that runs plain adb install, adb shell or adb reverse works on a machine with one phone and fails on a machine with a phone and an emulator, or two emulators:","fixAnchor":"workaround","src":"cases/android/ci-agents/android-adb-more-than-one-device.md","related":[]}
---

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

## Sources

- [developer.android.com/tools/adb](https://developer.android.com/tools/adb)
- [whiskerrs/whisker#906](https://github.com/whiskerrs/whisker/issues/906)
