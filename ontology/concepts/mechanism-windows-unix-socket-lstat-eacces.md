---
id: mechanism-windows-unix-socket-lstat-eacces
type: Mechanism
label: "A working Windows Unix socket can be listed while lstat denies access"
---

## Definition

A Windows AF_UNIX socket file is a reparse point. On Windows 11 with Bun 1.3.14 the socket served requests while lstat on its path failed with EACCES, existsSync returned false and readdir still listed it, so existence checks on the socket path lie.
