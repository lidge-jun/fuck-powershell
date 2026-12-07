---
id: mechanism-lsof-filesystem-stall
type: Mechanism
label: "lsof metadata stall"
---

## Definition

A socket-owner lookup using lsof can stall while accessing filesystem metadata on a busy removable volume, exceeding a caller deadline.
