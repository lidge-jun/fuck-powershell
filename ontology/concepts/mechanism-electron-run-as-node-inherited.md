---
id: mechanism-electron-run-as-node-inherited
type: Mechanism
label: "ELECTRON_RUN_AS_NODE inherited"
---

## Definition

ELECTRON_RUN_AS_NODE set on an Electron app's Node-mode backend is inherited by every process spawned below it unless removed, so any Electron app later launched from that tree starts as plain Node.
