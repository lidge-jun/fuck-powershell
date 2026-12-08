---
id: workaround-separate-userspace-rsd-tunnel
type: Workaround
label: "Use a separate userspace RSD tunnel"
---

## Definition

Open RemoteServiceDiscovery connections over a tunnel of your own (a userspace tunnel) with a stable UUID of your own, never over macOS remoted's native tunnel, where any second connection evicts remoted.
