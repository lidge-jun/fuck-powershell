---
id: workaround-skip-failed-conpty-cleanup
type: Workaround
label: "skip failed ConPTY cleanup"
---

## Definition

Suppress native cleanup after a failed ConPTY connection to avoid a second close.

## Why it's unsafe

Skipping native cleanup can leave the pseudoconsole open and leak its resources.
