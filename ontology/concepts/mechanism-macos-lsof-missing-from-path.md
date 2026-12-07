---
id: mechanism-macos-lsof-missing-from-path
type: Mechanism
label: "A macOS login PATH without sbin can hide lsof"
---

## Definition

Command lookup searches PATH; the recorded login environment did not include the directory containing lsof. This listener probe also could not use Linux `/proc`.
