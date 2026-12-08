---
id: mechanism-adb-target-selection
type: Mechanism
label: "adb needs exactly one target device"
---

## Definition

With several devices or emulators attached and no -s, -d, -e, -t or ANDROID_SERIAL, adb refuses a device command instead of choosing one.
