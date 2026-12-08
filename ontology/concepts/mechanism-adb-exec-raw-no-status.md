---
id: mechanism-adb-exec-raw-no-status
type: Mechanism
label: "adb exec-out runs raw without the shell protocol"
---

## Definition

adb exec-out runs the device command as a raw subprocess without the shell protocol: after a successful connection the client exits 0 whatever the command returned, and the command's stderr shares the stdout socket, so warnings and usage text are mixed into binary output.
