---
title: "adb shell joins its arguments with spaces and the device's sh parses the line again, so a path with a space or quote splits"
description: "adb push \"part one.mp3\" /data/local/tmp/ works, and the next adb shell chmod 644 \"/data/local/tmp/part one.mp3\" fails on two files that do not exist (libretto#130). Host-side quoting looked correct, and a spawn with an…"
fp: {"id":"android-adb-shell-args-reparsed-by-device-shell","category":"args-quoting","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android version-unrecorded emulator · andrepaim/libretto#130"],"failure":"misleading-error","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-adb-shell-remote-reparse","label":"adb shell remote reparse"}],"fixes":[{"id":"workaround-quote-for-device-shell","label":"quote for device shell"}],"unsafe":[],"refs":[{"url":"https://github.com/andrepaim/libretto/issues/130","label":"andrepaim/libretto#130"},{"url":"https://github.com/appium/appium-adb/pull/905","label":"appium/appium-adb#905"}],"summary":"adb push \"part one.mp3\" /data/local/tmp/ works, and the next adb shell chmod 644 \"/data/local/tmp/part one.mp3\" fails on two files that do not exist (libretto#130). Host-side quoting looked correct, and a spawn with an…","fixAnchor":"workaround","src":"cases/android/args-quoting/android-adb-shell-args-reparsed-by-device-shell.md","related":[{"id":"android-input-text-percent-s-becomes-space","category":"args-quoting","title":"adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument","os":["android"]},{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"linux-proc-self-exe-survives-unlink","category":"processes","title":"A deleted running test binary cannot be relaunched by its old pathname","os":["linux"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]}]}
---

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

## Sources

- [andrepaim/libretto#130](https://github.com/andrepaim/libretto/issues/130)
- [appium/appium-adb#905](https://github.com/appium/appium-adb/pull/905)
