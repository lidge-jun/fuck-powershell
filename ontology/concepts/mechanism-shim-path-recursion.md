---
id: mechanism-shim-path-recursion
type: Mechanism
label: "shim path recursion"
---

## Definition

A saved launcher can resolve its command name through PATH back to the wrapper that invokes it, creating a cycle of exec calls.
