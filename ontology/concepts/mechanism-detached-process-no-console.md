---
id: mechanism-detached-process-no-console
type: Mechanism
label: "detached process no console"
---

## Definition

DETACHED_PROCESS (Node detached:true) starts a child with no console. CREATE_NO_WINDOW is ignored alongside it, so every console program that child later starts without its own flag gets a new, visible console.
