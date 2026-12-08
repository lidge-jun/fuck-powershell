---
id: mechanism-emulator-serial-from-console-port
type: Mechanism
label: "emulator adb serial is derived from the console port"
---

## Definition

An emulator's adb serial is emulator-<console port>; the AVD name is not part of it, so a serial coming online does not identify which AVD answers, and a freed port can be taken by another emulator.
