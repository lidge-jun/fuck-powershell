---
id: mechanism-syspolicyd-first-exec-check
type: Mechanism
label: "syspolicyd first exec check"
---

## Definition

On first exec syspolicyd assesses the binary file. If the file is replaced or moved within about 0.3 s of the exec, the check cannot read it and the process is killed as a malware rejection.
