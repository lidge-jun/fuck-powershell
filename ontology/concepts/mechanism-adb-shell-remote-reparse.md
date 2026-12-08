---
id: mechanism-adb-shell-remote-reparse
type: Mechanism
label: "adb shell re-parses arguments on the device"
---

## Definition

adb shell joins its arguments with spaces into one command line that the device's /system/bin/sh parses again, so host quoting or an argv array does not protect spaces or shell syntax.
