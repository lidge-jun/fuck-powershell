---
id: workaround-electron-helper-or-utility-process
type: Workaround
label: "Helper binary, utilityProcess or real node"
---

## Definition

Run Node-mode children through process.helperExecPath (the LSUIElement Helper on macOS), utilityProcess.fork() or a bundled real node binary, never through the app's main executable.
