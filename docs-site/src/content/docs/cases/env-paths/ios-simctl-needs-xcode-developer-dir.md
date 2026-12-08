---
title: "xcrun cannot find simctl (exit 72) when the developer directory is the Command Line Tools instead of Xcode"
description: "xcrun simctl ... fails with:"
fp: {"id":"ios-simctl-needs-xcode-developer-dir","category":"env-paths","os":["ios"],"versions":null,"applies":{"env":["simulator"]},"appliesSummary":"ios · env simulator","verifiedOn":["ios version-unrecorded · first-party probe 2026-12-08","ios version-unrecorded · flutter/flutter#94722"],"failure":"misleading-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-simctl","label":"simctl"}],"failsAs":[{"id":"error-xcrun-unable-to-find-utility","label":"xcrun unable to find utility"}],"mechanisms":[{"id":"mechanism-xcrun-developer-dir-selects-toolchain","label":"xcrun developer dir selects toolchain"}],"fixes":[{"id":"workaround-select-xcode-developer-dir","label":"select xcode developer dir"}],"unsafe":[],"refs":[{"url":"https://github.com/flutter/flutter/issues/94722","label":"flutter/flutter#94722"},{"url":"https://developer.apple.com/documentation/xcode/installing-the-command-line-tools/","label":"developer.apple.com/documentation/xcode/installing-the-command-line-tools"}],"summary":"xcrun simctl ... fails with:","fixAnchor":"workaround","src":"cases/ios/env-paths/ios-simctl-needs-xcode-developer-dir.md","related":[]}
---

## Symptom

`xcrun simctl ...` fails with:

```
xcrun: error: unable to find utility "simctl", not a developer tool or in PATH
```

and exit status 72, on a Mac where Xcode is installed and the simulators work from Xcode.
Tools that wrap simctl report their own error instead (flutter#94722 shows
`Error executing simctl: 72`), which points away from the cause.

## Repro

OBSERVED on macOS 27.0 with Xcode 27.0 and the Command Line Tools both installed
(2026-12-08). The iOS version does not matter: no device is involved.

```
xcrun simctl list >/dev/null; echo $?                                                  # 0
DEVELOPER_DIR=/Library/Developer/CommandLineTools xcrun simctl list >/dev/null; echo $?  # 72
```

The same happens without the variable when `xcode-select -p` prints
`/Library/Developer/CommandLineTools`, for example after installing the Command Line
Tools on their own or after `xcode-select --install` on a fresh machine.

## Cause

`xcrun` looks tools up in the active developer directory: `DEVELOPER_DIR` if set, else the
`xcode-select` choice. The Command Line Tools package contains compilers and SDKs but no
`simctl`, `devicectl` or simulator runtimes; those ship only inside Xcode.app.

## Workaround

Point the developer directory at Xcode for the commands that need it: `sudo xcode-select -s
/Applications/Xcode.app/Contents/Developer`, or set `DEVELOPER_DIR` per command so a CI job
does not change the machine-wide choice. Check `xcode-select -p` (and `DEVELOPER_DIR`) first
when simctl or devicectl is "not a developer tool".

## Sources

- [flutter/flutter#94722](https://github.com/flutter/flutter/issues/94722)
- [developer.apple.com/documentation/xcode/installing-the-command-line-tools](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools/)
