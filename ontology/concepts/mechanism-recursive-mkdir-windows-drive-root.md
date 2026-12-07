---
id: mechanism-recursive-mkdir-windows-drive-root
type: Mechanism
label: "recursive mkdir on a Windows drive root can fail"
---

## Definition

A recursive directory creation request directed at an already existing Windows drive root can fail with EPERM instead of behaving like recursive creation of an ordinary existing directory.
