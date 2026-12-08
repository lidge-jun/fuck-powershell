---
id: android-adb-shell-exit-status-zero-without-shell-protocol
title: "adb shell returns 0 even when the remote command fails on pre-7 devices, with an old adb, or with -x"
category: exit-codes
os: [android]
failure: silent
context: [agent, ci, script]
source: third-party
repro: historical
verified_on:
  - "android not-observed · AOSP adb/commandline.cpp at android-cts-7.0_r18"
refs:
  - https://android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp
  - https://developer.android.com/tools/releases/platform-tools
ontology:
  affects: [env-android]
  invokes: [command-adb]
  caused_by: [mechanism-adb-shell-protocol-exit-status]
  mitigated_by: [workaround-adb-exit-sentinel]
---

# adb shell returns 0 even when the remote command fails on pre-7 devices, with an old adb, or with -x

## Symptom

`adb shell false; echo $?` prints 0. A CI step that runs `adb shell some-check` and trusts the
exit status passes while the check failed on the device.

## Repro

From AOSP source (not run here: no Android SDK or device on this machine). Any of the three
conditions in Cause is enough:

```
adb shell false; echo $?      # 0 against Android 6 or older, or from an adb client without the shell protocol
adb shell -x false; echo $?   # 0 on any device: -x turns the shell protocol off
```

## Cause

`RemoteShell()` in adb's commandline.cpp: "On success returns the remote exit code if
|use_shell_protocol| is true, 0 otherwise." The shell protocol (separate stdout/stderr and the
remote exit code) is used only when both the adb client and the device's adbd support it,
which on the device side means Android 7.0 or later; `-x` turns it off on purpose ("disable
remote exit codes and stdout/stderr separation").

## Workaround

Do not trust `adb shell`'s status when the device or the adb binary might be old. Print the
remote status yourself and parse it: `adb shell 'cmd; echo "__rc=$?"'`, then read the last
line. Keep platform-tools current and do not pass `-x` where you need the status.
