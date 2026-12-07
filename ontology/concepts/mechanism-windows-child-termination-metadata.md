---
id: mechanism-windows-child-termination-metadata
type: Mechanism
label: "Windows child termination metadata lacks POSIX signal identity"
---

## Definition

A Windows process termination is represented by an exit code rather than POSIX signal status; a Bun child killed with SIGKILL can therefore report null signalCode and a nonzero exit code.
