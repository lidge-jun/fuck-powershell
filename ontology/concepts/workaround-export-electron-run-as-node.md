---
id: workaround-export-electron-run-as-node
type: Workaround
label: "export ELECTRON_RUN_AS_NODE everywhere"
---

## Definition

Keep ELECTRON_RUN_AS_NODE=1 in the whole helper or host environment so that every spawn of process.execPath runs as Node.

## Why it's unsafe

Every descendant inherits it: real tools, shells and agent sessions carry it, and an Electron app they launch with the runAsNode fuse on (the default) starts as plain Node and exits without a window. Set it on the Node-mode child only.
