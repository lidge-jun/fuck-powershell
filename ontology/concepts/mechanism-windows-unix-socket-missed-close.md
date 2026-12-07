---
id: mechanism-windows-unix-socket-missed-close
type: Mechanism
label: "pending Windows Unix socket read misses close"
---

## Definition

A pending AF_UNIX read on Windows may fail to return when the peer closes or half-closes, leaving a protocol waiting for an end-of-stream notification.
