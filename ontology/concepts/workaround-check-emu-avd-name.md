---
id: workaround-check-emu-avd-name
type: Workaround
label: "confirm the AVD name before trusting an emulator serial"
---

## Definition

Run adb -s <serial> emu avd name and compare it with the AVD you started, when adopting the serial and right before emu kill; keep your own launch's port and process handle.
