---
id: mechanism-windows-stale-parent-pid
type: Mechanism
label: "Windows retains the original parent PID after parent exit"
---

## Definition

An orphaned Windows process can continue to report its original parent PID after that parent exits, so a watcher that relies on the PID changing does not detect parent loss.
