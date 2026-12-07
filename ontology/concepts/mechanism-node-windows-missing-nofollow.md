---
id: mechanism-node-windows-missing-nofollow
type: Mechanism
label: "Node on Windows omits the no-follow open constant"
---

## Definition

When a platform does not expose Node's O_NOFOLLOW constant, JavaScript bitwise coercion turns the undefined value into zero, so OR-ing it into open flags does not request refusal of a symbolic link.
