---
title: "adb shell joins its arguments with spaces without escaping, and the device's sh parses the line again, so a path with a space or quote splits"
description: "adb push \"part one.mp3\" /data/local/tmp/ works, and a following adb shell chmod 644 \"/data/local/tmp/part one.mp3\" acts on two names, /data/local/tmp/part and one.mp3, neither of which exists. Host-side quoting looked…"
fp: {"id":"android-adb-shell-args-reparsed-by-device-shell","category":"args-quoting","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android not-observed · AOSP adb/commandline.cpp joins shell arguments with spaces and does not escape them"],"failure":"misleading-error","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-adb-shell-remote-reparse","label":"adb shell remote reparse"}],"fixes":[{"id":"workaround-quote-for-device-shell","label":"quote for device shell"}],"unsafe":[],"refs":[{"url":"https://android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp#810","label":"android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp#810"},{"url":"https://github.com/appium/appium-adb/pull/905","label":"appium/appium-adb#905"},{"url":"https://github.com/andrepaim/libretto/issues/130","label":"andrepaim/libretto#130"}],"summary":"adb push \"part one.mp3\" /data/local/tmp/ works, and a following adb shell chmod 644 \"/data/local/tmp/part one.mp3\" acts on two names, /data/local/tmp/part and one.mp3, neither of which exists. Host-side quoting looked…","fixAnchor":"workaround","src":"cases/android/args-quoting/android-adb-shell-args-reparsed-by-device-shell.md","related":[{"id":"android-input-text-percent-s-becomes-space","category":"args-quoting","title":"adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument","os":["android"]},{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"linux-proc-self-exe-survives-unlink","category":"processes","title":"A deleted running test binary cannot be relaunched by its old pathname","os":["linux"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]}]}
---

## Symptom

`adb push "part one.mp3" /data/local/tmp/` works, and a following
`adb shell chmod 644 "/data/local/tmp/part one.mp3"` acts on two names, `/data/local/tmp/part`
and `one.mp3`, neither of which exists. Host-side quoting looked correct, and spawning adb with
an argv array looked safer still. A name holding `;` or `$(...)` runs that text on the device.

## Repro

Derived from adb's source; not run on a device here (no Android SDK on this machine).
libretto#130 reproduces the shape with a stand-in adb that, like adb, hands the joined line to
`sh -c` (`chmod: cannot access '…/part': No such file or directory`, and `Syntax error:
Unterminated quoted string` for a name with an apostrophe):

```
adb push "part one.mp3" /data/local/tmp/            # the remote path is taken literally
adb shell chmod 644 "/data/local/tmp/part one.mp3"  # the device sh sees: chmod 644 /data/local/tmp/part one.mp3
```

## Cause

adb's client builds the shell command with
`android::base::Join(std::vector<const char*>(argv, argv + argc), ' ')` under the comment
"We don't escape here, just like ssh(1)" (commandline.cpp, line 810 at android-cts-7.0_r18).
The device's `/system/bin/sh` then parses that one line. Host quotes are consumed by the host
shell (or never existed, with an argv array), so spaces split words and `;`, `$(...)` or `*` are
interpreted on the device. adb's own wrappers in the same file (the logcat command, among others)
`escape_arg` every argument they forward for this reason; appium-adb#905 quoted activity-start arguments the
same way.

## Workaround

Quote each argument for a POSIX shell before handing it to `adb shell` (single quotes, with
`'` written as `'\''`), even when you spawn adb with an argv array. Better, avoid the second
parse: `adb push`/`adb pull` take paths literally, and fixed scripts on the device can read
values from a file instead of the command line.

## Sources

- [android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp#810](https://android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp#810)
- [appium/appium-adb#905](https://github.com/appium/appium-adb/pull/905)
- [andrepaim/libretto#130](https://github.com/andrepaim/libretto/issues/130)
