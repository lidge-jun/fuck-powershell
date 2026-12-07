---
id: mechanism-windows-unix-socket-unread-reset
type: Mechanism
label: "unread Unix socket input leads to reset and lost reply"
---

## Definition

A Windows AF_UNIX connection closed with inbound data unread can reset, discarding replies the peer has not yet read.
