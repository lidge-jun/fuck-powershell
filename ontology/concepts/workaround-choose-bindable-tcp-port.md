---
id: workaround-choose-bindable-tcp-port
type: Workaround
label: "bind an available TCP port and retain the socket"
---

## Definition

Inspect applicable Windows excluded ranges and bind a suitable alternative, or let the OS choose a port and publish it. Keep the bound socket open and handle bind failures because a separate probe can race and range listings do not prove availability.
