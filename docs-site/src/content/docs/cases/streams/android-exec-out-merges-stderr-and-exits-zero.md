---
title: "adb exec-out mixes the device command's stderr into the bytes on stdout and exits 0 whatever the device command returned, so a warning or usage text becomes part of the \\\"image\\\""
description: "A tool takes screenshots with adb exec-out screencap -p > shot.png (the usual advice, because adb shell can turn LF into CRLF). It works on one phone and fails on a foldable: the file no longer starts with the PNG…"
fp: {"id":"android-exec-out-merges-stderr-and-exits-zero","category":"streams","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android version-unrecorded · MaaAssistantArknights/MaaAssistantArknights#16927","android not-observed · AOSP adb client/commandline.cpp and daemon/shell_service.cpp at android-15.0.0_r1"],"failure":"misleading-error","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-image-bad-magic","label":"image bad magic"}],"mechanisms":[{"id":"mechanism-adb-exec-raw-no-status","label":"adb exec raw no status"}],"fixes":[{"id":"workaround-check-image-magic-and-stderr","label":"check image magic and stderr"}],"unsafe":[],"refs":[{"url":"https://github.com/MaaAssistantArknights/MaaAssistantArknights/pull/16927","label":"MaaAssistantArknights/MaaAssistantArknights#16927"},{"url":"https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/client/commandline.cpp#1784","label":"android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/client/commandline.cpp#1784"},{"url":"https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/services.cpp#351","label":"android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/services.cpp#351"},{"url":"https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/shell_service.cpp#322","label":"android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/shell_service.cpp#322"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-15.0.0_r1/cmds/screencap/screencap.cpp#291","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-15.0.0_r1/cmds/screencap/screencap.cpp#291"},{"url":"https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-16.0.0_r1/cmds/screencap/screencap.cpp#290","label":"android.googlesource.com/platform/frameworks/base/+/refs/tags/android-16.0.0_r1/cmds/screencap/screencap.cpp#290"},{"url":"https://developer.android.com/tools/adb","label":"developer.android.com/tools/adb"}],"summary":"A tool takes screenshots with adb exec-out screencap -p > shot.png (the usual advice, because adb shell can turn LF into CRLF). It works on one phone and fails on a foldable: the file no longer starts with the PNG…","fixAnchor":"workaround","src":"cases/android/streams/android-exec-out-merges-stderr-and-exits-zero.md","related":[]}
---

## Symptom

A tool takes screenshots with `adb exec-out screencap -p > shot.png` (the usual advice, because
`adb shell` can turn LF into CRLF). It works on one phone and fails on a foldable: the file no
longer starts with the PNG signature and the decoder rejects it. MAA#16927 shows the bytes on a
Pixel Fold: three lines of `[Warning] Multiple displays were found, but no display id was
specified! ...` and then `\x89PNG`. adb exited 0, so nothing upstream noticed.

The same happens with a flag the device's screencap does not know. `screencap -j` (JPEG) only
exists from Android 16; on older releases screencap prints its usage and returns 1, and
`adb exec-out screencap -j > shot.jpg` still exits 0 with the usage text in `shot.jpg`.

## Repro

From AOSP source and the report in MAA#16927 (not run here: no Android SDK or device on this
machine):

```
adb exec-out screencap -p > shot.png; echo $?   # 0; on a multi-display device shot.png starts with "[Warning] ..."
head -c 8 shot.png | xxd                        # not 89 50 4e 47 0d 0a 1a 0a
adb exec-out screencap -j > shot.jpg; echo $?   # Android 15 and older: 0, shot.jpg holds screencap's usage text
```

## Cause

Two properties of the `exec:` service, both in adb's source at android-15.0.0_r1:

- Once the connection is made, the client's `exec-out` branch copies the socket to stdout and
  then `return 0;` (client/commandline.cpp, lines 1784-1809); only a failed connection to the
  device returns non-zero. The daemon starts `exec:` as a raw subprocess with
  `SubprocessProtocol::kNone` (daemon/services.cpp, lines 351-353), so there is no remote exit
  status to forward.
- Only the shell protocol gets a separate stderr socket ("Raw subprocess + shell protocol allows
  for splitting stderr", daemon/shell_service.cpp, lines 322-328). Without it the child's stderr
  is the same socket as its stdout, so whatever the device command writes to stderr is
  interleaved with the binary output.

screencap writes its warnings and usage to stderr: the multi-display warning when no `-d` is
given, and `usage()` plus `return 1` for an unknown option (screencap.cpp at android-15.0.0_r1,
lines 291-297; `-j` appears in the option string only at android-16.0.0_r1, line 290).

## Workaround

Treat `exec-out` output as untrusted bytes: check the magic number before decoding (`89 50 4E
47` for PNG, `FF D8 FF` for JPEG) and report the leading text as the error when it does not
match. Pass `-d <display-id>` to screencap on devices with more than one display. Do not rely
on newer screencap flags without checking the device's release first. When you need the exit
status or a clean stderr, use `adb shell` with the shell protocol (Android 7+, current
platform-tools), or write the file on the device (`screencap -p /data/local/tmp/s.png`), check
the status, then `adb pull` it.

## Sources

- [MaaAssistantArknights/MaaAssistantArknights#16927](https://github.com/MaaAssistantArknights/MaaAssistantArknights/pull/16927)
- [android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/client/commandline.cpp#1784](https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/client/commandline.cpp#1784)
- [android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/services.cpp#351](https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/services.cpp#351)
- [android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/shell_service.cpp#322](https://android.googlesource.com/platform/packages/modules/adb/+/refs/tags/android-15.0.0_r1/daemon/shell_service.cpp#322)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-15.0.0_r1/cmds/screencap/screencap.cpp#291](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-15.0.0_r1/cmds/screencap/screencap.cpp#291)
- [android.googlesource.com/platform/frameworks/base/+/refs/tags/android-16.0.0_r1/cmds/screencap/screencap.cpp#290](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-16.0.0_r1/cmds/screencap/screencap.cpp#290)
- [developer.android.com/tools/adb](https://developer.android.com/tools/adb)
