---
id: mechanism-bun-windows-unref-drain
type: Mechanism
label: "Bun Windows unreferenced drain timer"
---

## Definition

In reported Bun Windows CI shutdown and stream-drain states, an unreferenced timer used to complete a pending drain did not run, leaving the drain unresolved. The exact runtime conditions and internal event-loop cause are not established.
