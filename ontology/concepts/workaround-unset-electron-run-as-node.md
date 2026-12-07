---
id: workaround-unset-electron-run-as-node
type: Workaround
label: "unset ELECTRON_RUN_AS_NODE"
---

## Definition

Delete ELECTRON_RUN_AS_NODE from a backend's own environment before it spawns sessions or tools, and launch Electron apps from an affected shell with env -u ELECTRON_RUN_AS_NODE.
