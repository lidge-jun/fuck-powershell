---
id: mechanism-node-pty-conpty-failed-connect-double-close
type: Mechanism
label: "failed ConPTY connection double close"
---

## Definition

A node-pty Windows failed-connect cleanup path can close the same pseudoconsole twice and corrupt the process heap.
