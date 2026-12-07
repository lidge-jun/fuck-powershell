---
id: mechanism-test-path-includes-system-dirs
type: Mechanism
label: "test path includes system dirs"
---

## Definition

A test that sets PATH to a realistic service PATH (/usr/bin:/bin...) to prove a tool is not on PATH still exposes the machine's real tools there; on many Linux hosts the distro package installs the tool into /usr/bin.
