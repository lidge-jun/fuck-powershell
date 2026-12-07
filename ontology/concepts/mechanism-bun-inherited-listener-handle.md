---
id: mechanism-bun-inherited-listener-handle
type: Mechanism
label: "Bun child inherits a Windows listener handle"
---

## Definition

On affected Windows Bun versions, a spawned child may inherit a listener handle and keep its port bound after the parent closes its own handle or exits.
