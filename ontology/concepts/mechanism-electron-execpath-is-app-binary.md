---
id: mechanism-electron-execpath-is-app-binary
type: Mechanism
label: "Electron execPath is the app binary"
---

## Definition

In an Electron app process.execPath is the app's main executable. It runs as Node only while ELECTRON_RUN_AS_NODE is set and the runAsNode fuse is on; otherwise a spawn of it starts another copy of the GUI app, which on macOS registers as a Foreground app and quits as a second instance.
