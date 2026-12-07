---
id: workaround-spawn-inaccessible-cwd
type: Workaround
label: "spawn inaccessible cwd"
---

## Definition

Check the working directory separately from executable lookup. Choose an accessible home directory or root for background launches, and report the actual failing path. Changing cwd can alter relative path semantics.
