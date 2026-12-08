---
id: mechanism-adb-server-client-version-lock
type: Mechanism
label: "adb client and server must share a version"
---

## Definition

An adb client that finds a per-host adb server of a different version kills it and starts its own, dropping the connections other tools held through it.
