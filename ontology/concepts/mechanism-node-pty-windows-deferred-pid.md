---
id: mechanism-node-pty-windows-deferred-pid
type: Mechanism
label: "Windows node-pty defers process creation"
---

## Definition

Some node-pty versions defer Windows process creation until named-pipe setup completes, so the spawn result can exist before it contains a usable process ID.
