---
id: android-adb-shell-binary-output-crlf
title: "binary output piped through adb shell can arrive corrupted, LF turned into CRLF (seen with a tar pipe on a Windows host)"
category: streams
os: [android]
failure: silent
context: [agent, ci, script]
source: third-party
repro: historical
verified_on:
  - "android 12 emulator · fastlane/fastlane#29548"
refs:
  - https://github.com/fastlane/fastlane/issues/29548
  - https://developer.android.com/tools/adb
ontology:
  affects: [env-android]
  invokes: [command-adb]
  caused_by: [mechanism-adb-shell-pty-newline-translation]
  mitigated_by: [workaround-adb-exec-out]
  unsafe_fix: [workaround-strip-cr-from-adb-output]
---

# binary output piped through adb shell can arrive corrupted, LF turned into CRLF (seen with a tar pipe on a Windows host)

## Symptom

fastlane's screengrab copies screenshots off an Android 12+ emulator with
`adb shell "tar -cC <dir> <name>" | tar -x` on a Windows host. The command succeeds, but the PNG
files will not open: the signature arrives as `89 50 4E 47 0D 0D 0A 1A` instead of
`89 50 4E 47 0D 0A 1A 0A` (fastlane#29548).

## Repro

Reported in fastlane#29548 (not run here: no Android SDK on this machine); the report covers the
tar pipe on a Windows host. Whether another setup translates depends on the adb version, the
device and the host, so treat this as a diagnostic, not a guaranteed repro: stream a known file
through `adb shell` and compare its hash with the same file fetched by `adb pull` or
`adb exec-out`.

## Cause

In the reported setup `adb shell` translated line endings in text mode, so 0x0A bytes gained a
0x0D; that is harmless for text and destructive for binary data. adb chooses between a terminal
and a raw stream per configuration, so not every host and device pair does this, which is why it
surfaces on one machine and not another. The adb guide's own screenshot example says "use
'exec-out' instead of 'shell' to get raw data".

## Workaround

Use `adb exec-out <cmd>` for anything binary (`adb exec-out screencap -p > screen.png`), or
write the file on the device and `adb pull` it. Verify the PNG signature or a hash in tests.

## Why stripping CR is unsafe

Replacing `\r\n` with `\n` afterwards also rewrites 0x0D 0x0A pairs that were really in the
data, so it repairs some images and corrupts others; it hides the bug instead of avoiding it.
