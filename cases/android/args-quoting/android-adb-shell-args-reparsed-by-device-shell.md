---
id: android-adb-shell-args-reparsed-by-device-shell
title: "adb shell joins its arguments with spaces and the device's sh parses the line again, so a path with a space or quote splits"
category: args-quoting
os: [android]
failure: misleading-error
context: [agent, script]
source: third-party
repro: historical
verified_on:
  - "android version-unrecorded emulator · andrepaim/libretto#130"
refs:
  - https://github.com/andrepaim/libretto/issues/130
  - https://github.com/appium/appium-adb/pull/905
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-enoent]
  caused_by: [mechanism-adb-shell-remote-reparse]
  mitigated_by: [workaround-quote-for-device-shell]
---

# adb shell joins its arguments with spaces and the device's sh parses the line again, so a path with a space or quote splits

## Symptom

`adb push "part one.mp3" /data/local/tmp/` works, and the next
`adb shell chmod 644 "/data/local/tmp/part one.mp3"` fails on two files that do not exist
(libretto#130). Host-side quoting looked correct, and a spawn with an argv array looked
safer still.

## Repro

Reported in libretto#130 (not run here: no Android SDK on this machine):

```
adb push "part one.mp3" /data/local/tmp/       # remote path taken literally: ok
adb shell chmod 644 "/data/local/tmp/part one.mp3"
# the device runs: chmod 644 /data/local/tmp/part one.mp3
# chmod gets two names that do not exist, and the step fails
```

## Cause

`adb shell` does not pass an argv to the device. It joins its arguments with spaces into one
command line, and the device's `/system/bin/sh` parses that line again. Host quotes are
consumed by the host shell (or never existed, with an argv array), so spaces split words and
`;`, `$(...)` or `*` are interpreted on the device. appium-adb#905 fixed the same class for
activity-start arguments by quoting every value for the remote shell.

## Workaround

Quote each argument for a POSIX shell before handing it to `adb shell` (single quotes, with
`'` written as `'\''`), even when you spawn adb with an argv array. Better, avoid the second
parse: `adb push`/`adb pull` take paths literally, and fixed scripts on the device can read
values from a file instead of the command line.
