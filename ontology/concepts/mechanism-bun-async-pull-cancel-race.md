---
id: mechanism-bun-async-pull-cancel-race
type: Mechanism
label: "Bun asynchronous pull cancellation crash"
---

## Definition

Canceling a stream while an asynchronous pull is active can coincide with a Bun runtime crash.
