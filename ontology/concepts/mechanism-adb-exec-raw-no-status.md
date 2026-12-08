---
id: mechanism-adb-exec-raw-no-status
type: Mechanism
label: "adb exec-out runs raw without the shell protocol"
---

## Definition

adb exec-out runs the device command as a raw subprocess without the shell protocol: the client always exits 0 and the command's stderr shares the stdout socket, so warnings and usage text are mixed into binary output.
