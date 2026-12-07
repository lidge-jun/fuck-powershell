---
id: error-macos-lsof-missing-from-path
type: ErrorSignature
label: "A macOS login PATH without sbin can hide lsof"
---

## Definition

OBSERVED: a Mac login PATH omitted `/usr/sbin`; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although `/usr/sbin/lsof` existed.
