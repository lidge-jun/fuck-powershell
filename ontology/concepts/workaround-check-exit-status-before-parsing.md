---
id: workaround-check-exit-status-before-parsing
type: Workaround
label: "Check the exit status before parsing stdout"
---

## Definition

Treat any non-zero status as failure, keep stdout and stderr for the message, and parse stdout only after a zero exit.
