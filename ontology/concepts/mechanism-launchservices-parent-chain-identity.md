---
id: mechanism-launchservices-parent-chain-identity
type: Mechanism
label: "LaunchServices registers a helper under its app ancestor"
---

## Definition

On macOS 27.2 (observed), an unbundled executable that checks in with LaunchServices is registered under the nearest registered app on its live parent chain, with that app's name, bundle ID and a brief Foreground stage that shows the Dock icon. Coalition, responsibility and environment do not change it.
