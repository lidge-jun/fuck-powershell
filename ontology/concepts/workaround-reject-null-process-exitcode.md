---
id: workaround-reject-null-process-exitcode
type: Workaround
label: "reject a missing process exit code"
---

## Definition

Check a returned process object's exit code for null and report an unknown status as failure instead of forwarding it as a successful exit.
