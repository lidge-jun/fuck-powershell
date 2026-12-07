---
id: mechanism-bun-spawnsync-finalizer-poll-drift
type: Mechanism
label: "Bun spawnSync finalizer poll drift"
---

## Definition

A finalizer changes a cached synchronous spawn loop poll count, preventing later child exits from being observed.
