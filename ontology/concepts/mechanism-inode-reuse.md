---
id: mechanism-inode-reuse
type: Mechanism
label: "inode reuse after unlink"
---

## Definition

A filesystem may assign the inode number of an unlinked file to a newly created file, so device and inode alone do not establish identity across deletion.
