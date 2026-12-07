---
id: workaround-electron-run-as-node-child-only
type: Workaround
label: "ELECTRON_RUN_AS_NODE on the Node-mode child only"
---

## Definition

Set ELECTRON_RUN_AS_NODE=1 only in the environment of the child that runs the Electron binary as Node, when the parent runs inside Electron, and remove it before that child executes real tools.
