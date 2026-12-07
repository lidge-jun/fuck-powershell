---
id: mechanism-zombie-signal-zero
type: Mechanism
label: "zombie process remains addressable"
---

## Definition

An exited process can remain as a zombie until reaped and still have a PID that responds to a signal-zero existence check.
