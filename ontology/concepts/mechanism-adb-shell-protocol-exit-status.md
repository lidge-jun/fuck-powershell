---
id: mechanism-adb-shell-protocol-exit-status
type: Mechanism
label: "adb shell exit status needs the shell protocol"
---

## Definition

adb shell returns the remote exit code only when the client and the device's adbd both use the shell protocol (Android 7.0+); otherwise, or with -x, it returns 0 after a successful connection.
