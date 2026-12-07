---
id: mechanism-libuv-process-title-launchservices
type: Mechanism
label: "libuv process title checks in with LaunchServices"
---

## Definition

On macOS libuv sets process.title by checking the process in with LaunchServices using the main bundle's Info.plist; inside an app bundle without LSUIElement the process becomes a Foreground app with a Dock tile.
