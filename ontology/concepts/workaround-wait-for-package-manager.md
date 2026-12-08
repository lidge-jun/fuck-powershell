---
id: workaround-wait-for-package-manager
type: Workaround
label: "Wait for the package manager after boot"
---

## Definition

After sys.boot_completed=1, poll adb shell pm path android until it answers before installing or querying packages.
