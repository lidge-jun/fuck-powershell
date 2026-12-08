---
id: mechanism-rsd-single-connection-per-peer
type: Mechanism
label: "device keeps one RSD connection per peer"
---

## Definition

From iOS 26.2 a device keeps one RemoteServiceDiscovery connection per peer UUID, and on remoted's own tunnel a single one, so a second client evicts macOS remoted's connection.
