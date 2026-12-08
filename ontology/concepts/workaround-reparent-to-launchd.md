---
id: workaround-reparent-to-launchd
type: Workaround
label: "Reparent the helper to launchd"
---

## Definition

Double-fork so launchd is the program's parent, or run it as a launchd job or XPC service; it then registers as itself. A double fork loses waitpid supervision; a launchd job or XPC service also becomes its own responsible process.
