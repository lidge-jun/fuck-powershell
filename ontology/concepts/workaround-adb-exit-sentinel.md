---
id: workaround-adb-exit-sentinel
type: Workaround
label: "Print the remote exit status"
---

## Definition

Run adb shell 'cmd; echo "__rc=$?"' and parse the status from the output instead of trusting adb's own exit code.
