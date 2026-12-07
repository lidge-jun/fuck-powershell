---
id: mechanism-node-access-x-ok-windows
type: Mechanism
label: "Node X OK does not test a POSIX execute bit on Windows"
---

## Definition

Windows Node access checks do not implement the POSIX execute mode bit, so passing X_OK is not proof that the file can be launched as a program.
