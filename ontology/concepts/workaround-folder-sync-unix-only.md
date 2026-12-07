---
id: workaround-folder-sync-unix-only
type: Workaround
label: "folder sync unix only"
---

## Definition

Sync a folder after an atomic rename only on POSIX. Windows cannot flush a folder through the read-only handle File::open returns, so make the folder sync conditional or best-effort there.
