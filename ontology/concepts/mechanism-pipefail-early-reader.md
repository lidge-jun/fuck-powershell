---
id: mechanism-pipefail-early-reader
type: Mechanism
label: "pipefail early reader"
---

## Definition

A pipeline reader that exits early can cause its producer to receive SIGPIPE, which pipefail includes in the pipeline status.
