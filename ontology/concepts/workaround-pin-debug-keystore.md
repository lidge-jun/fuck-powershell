---
id: workaround-pin-debug-keystore
type: Workaround
label: "share one debug keystore across machines"
---

## Definition

Provision one debug keystore for the project so every machine and CI runner signs debug builds alike; on a mismatch uninstall deliberately (it deletes app data) and check adb's full output.
