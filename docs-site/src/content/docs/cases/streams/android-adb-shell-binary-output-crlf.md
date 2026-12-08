---
title: "binary output piped through adb shell (screencap, tar) arrives corrupted: LF becomes CRLF on the way"
description: "adb shell screencap -p > screen.png or adb shell \"tar -c ...\" | tar -x succeeds, but the PNG will not open and the archive is damaged. fastlane#29548 shows the PNG signature arriving as 89 50 4E 47 0D 0D 0A 1A instead…"
fp: {"id":"android-adb-shell-binary-output-crlf","category":"streams","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android 12 emulator · fastlane/fastlane#29548"],"failure":"silent","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[],"mechanisms":[{"id":"mechanism-adb-shell-pty-newline-translation","label":"adb shell pty newline translation"}],"fixes":[{"id":"workaround-adb-exec-out","label":"adb exec out"}],"unsafe":[{"id":"workaround-strip-cr-from-adb-output","label":"strip cr from adb output"}],"refs":[{"url":"https://github.com/fastlane/fastlane/issues/29548","label":"fastlane/fastlane#29548"},{"url":"https://developer.android.com/tools/adb","label":"developer.android.com/tools/adb"}],"summary":"adb shell screencap -p > screen.png or adb shell \"tar -c ...\" | tar -x succeeds, but the PNG will not open and the archive is damaged. fastlane#29548 shows the PNG signature arriving as 89 50 4E 47 0D 0D 0A 1A instead…","fixAnchor":"workaround","src":"cases/android/streams/android-adb-shell-binary-output-crlf.md","related":[]}
---

## Symptom

`adb shell screencap -p > screen.png` or `adb shell "tar -c ..." | tar -x` succeeds, but the PNG
will not open and the archive is damaged. fastlane#29548 shows the PNG signature arriving as
`89 50 4E 47 0D 0D 0A 1A` instead of `89 50 4E 47 0D 0A 1A 0A` (Android 12+ emulator, Windows
host).

## Repro

Reported in fastlane#29548 (not run here: no Android SDK on this machine). Pipe any binary
stream through `adb shell` and compare its hash with the file pulled by `adb pull`.

## Cause

`adb shell` is a terminal path: depending on the adb version, the device and the host, line
endings are translated in text mode, so every 0x0A byte can gain a 0x0D. That is harmless for
text and destructive for binary data. The adb guide's own screenshot example says "use
'exec-out' instead of 'shell' to get raw data".

## Workaround

Use `adb exec-out <cmd>` for anything binary (`adb exec-out screencap -p > screen.png`), or
write the file on the device and `adb pull` it. Verify the PNG signature or a hash in tests.

## Why stripping CR is unsafe

Replacing `\r\n` with `\n` afterwards also rewrites 0x0D 0x0A pairs that were really in the
data, so it repairs some images and corrupts others; it hides the bug instead of avoiding it.

## Sources

- [fastlane/fastlane#29548](https://github.com/fastlane/fastlane/issues/29548)
- [developer.android.com/tools/adb](https://developer.android.com/tools/adb)
