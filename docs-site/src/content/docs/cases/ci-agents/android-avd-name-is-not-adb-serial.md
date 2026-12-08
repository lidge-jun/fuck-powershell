---
title: "an emulator's adb serial comes from its console port, not its AVD name, so emulator-5554 can be a different AVD than the one you started"
description: "A tool starts emulator -avd Pixel8 -port 5556, waits for emulator-5556 to come online and then drives and finally stops it with adb -s emulator-5556 ... emu kill. On a host where another tool also starts emulators, the…"
fp: {"id":"android-avd-name-is-not-adb-serial","category":"ci-agents","os":["android"],"versions":null,"applies":{"env":["emulator"]},"appliesSummary":"android · env emulator","verifiedOn":["android version-unrecorded · expo/expo-device-hub#551"],"failure":"silent","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[],"mechanisms":[{"id":"mechanism-emulator-serial-from-console-port","label":"emulator serial from console port"}],"fixes":[{"id":"workaround-check-emu-avd-name","label":"check emu avd name"}],"unsafe":[],"refs":[{"url":"https://github.com/expo/expo-device-hub/issues/551","label":"expo/expo-device-hub#551"},{"url":"https://developer.android.com/tools/adb","label":"developer.android.com/tools/adb"},{"url":"https://developer.android.com/studio/run/emulator-commandline","label":"developer.android.com/studio/run/emulator-commandline"},{"url":"https://developer.android.com/studio/run/emulator-console","label":"developer.android.com/studio/run/emulator-console"}],"summary":"A tool starts emulator -avd Pixel8 -port 5556, waits for emulator-5556 to come online and then drives and finally stops it with adb -s emulator-5556 ... emu kill. On a host where another tool also starts emulators, the…","fixAnchor":"workaround","src":"cases/android/ci-agents/android-avd-name-is-not-adb-serial.md","related":[]}
---

## Symptom

A tool starts `emulator -avd Pixel_8 -port 5556`, waits for `emulator-5556` to come online and
then drives and finally stops it with `adb -s emulator-5556 ... emu kill`. On a host where
another tool also starts emulators, the serial that came online may belong to the other
tool's AVD. expo-device-hub#551 saw two tools pick console port 5556 six seconds apart: the
hub reported its AVD as booted although it never got a working console port, and could not
stop it later. A shutdown sent to that serial would reach whichever emulator holds the port
(the issue infers this from the code; it did not observe a wrong emulator killed).

## Repro

Reported in expo-device-hub#551 (not run here: no Android SDK on this machine):

```
emulator -avd A -port 5556 &       # tool 1
emulator -avd B -port 5556 &       # tool 2, seconds later; does not get the port
adb -s emulator-5556 emu avd name  # A: the serial tool 2 waits for is tool 1's emulator
```

## Cause

adb names an emulator after its console port (`emulator-5554`; the adb guide: "adb creates a
string to uniquely identify the device by its port number"). The emulator's `-port` sets the
console port and the adb port next to it, and the default is the first free pair from 5554.
The AVD name is not part of the serial, so "this serial came online" says nothing about which
AVD answers, and a port freed by one emulator can be taken by the next.

## Workaround

Ask the emulator which AVD it is before trusting a serial: `adb -s emulator-5556 emu avd name`
(the console's `avd name` command) must equal the AVD you started, both when you adopt the
serial and immediately before `emu kill`. Keep the emulator's process handle and port from
your own launch rather than picking the "first emulator" in `adb devices`. The check and the
kill are separate calls, so a small race remains (expo-device-hub#551 notes it); on a host
shared by several launchers, give each one its own port range. Run device-side teardown
(restoring an IME, pulling files) before `emu kill`, because the serial disappears with it.

## Sources

- [expo/expo-device-hub#551](https://github.com/expo/expo-device-hub/issues/551)
- [developer.android.com/tools/adb](https://developer.android.com/tools/adb)
- [developer.android.com/studio/run/emulator-commandline](https://developer.android.com/studio/run/emulator-commandline)
- [developer.android.com/studio/run/emulator-console](https://developer.android.com/studio/run/emulator-console)
