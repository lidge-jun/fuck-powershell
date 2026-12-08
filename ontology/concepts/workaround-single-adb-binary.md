---
id: workaround-single-adb-binary
type: Workaround
label: "Use one adb binary per machine"
---

## Definition

Find every adb (which -a adb, adb version), keep one, point bundling tools at it (scrcpy ADB=...), then restart the server once.
