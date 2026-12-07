---
id: workaround-set-windows-temp-env
type: Workaround
label: "set Windows and POSIX temporary directory variables"
---

## Definition

Set TEMP and TMP along with TMPDIR in a child's environment to redirect compatible Windows and POSIX temp consumers, and verify the behavior of the actual runtimes used.
