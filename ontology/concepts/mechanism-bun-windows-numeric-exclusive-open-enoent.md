---
id: mechanism-bun-windows-numeric-exclusive-open-enoent
type: Mechanism
label: "Numeric exclusive-create flags can fail to create a file in Bun on Windows"
---

## Definition

The commit attributes the failure to Bun translating the numeric flag combination without the creation bit. The affected version and internal implementation are not established in this lane.
