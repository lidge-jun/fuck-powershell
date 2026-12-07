---
id: mechanism-reused-process-identifier
type: Mechanism
label: "process identifier reuse"
---

## Definition

After a process exits, the operating system may assign its PID to another process, so a later PID-only probe cannot establish the identity of the original process.
