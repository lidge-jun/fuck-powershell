---
id: mechanism-apfs-filename-encoding
type: Mechanism
label: "APFS rejects invalid UTF-8 names"
---

## Definition

On the observed macOS APFS filesystem, creating a filename containing invalid UTF-8 bytes fails with EILSEQ.
