---
id: workaround-detached-process
type: Workaround
label: "detached process"
---

## Definition

Start a background child with DETACHED_PROCESS (Node detached:true) so that it shows no console.

## Why it's unsafe

The child itself shows nothing, but it has no console to pass on: CREATE_NO_WINDOW is ignored with DETACHED_PROCESS, and every console program the child starts without its own CREATE_NO_WINDOW opens a new visible window. Start the child and every child it starts with CREATE_NO_WINDOW instead.
