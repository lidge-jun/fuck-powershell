---
id: workaround-single-rsd-client
type: Workaround
label: "One owner for the device's RSD connection"
---

## Definition

Route every consumer through one process that owns the RemoteServiceDiscovery connection; a custom client uses its own stable UUID, never remoted's.
