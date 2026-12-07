---
id: mechanism-macos-data-volume-alias
type: Mechanism
label: "macOS data volume has canonical aliases"
---

## Definition

A macOS path may canonicalize to a /System/Volumes/Data spelling for the same root, so literal comparisons against the root spelling miss it.
