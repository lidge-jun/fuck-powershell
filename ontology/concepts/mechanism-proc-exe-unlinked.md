---
id: mechanism-proc-exe-unlinked
type: Mechanism
label: "proc executable link after unlink"
---

## Definition

Linux procfs exposes a running process executable through /proc/self/exe even if the original directory entry was unlinked, subject to procfs and access permissions.
