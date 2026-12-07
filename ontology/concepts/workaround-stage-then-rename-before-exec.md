---
id: workaround-stage-then-rename-before-exec
type: Workaround
label: "stage then rename before exec"
---

## Definition

Stage a new binary under a temporary name, then move it into place with one rename before anything execs it; never replace or move a file another process may have just started.
