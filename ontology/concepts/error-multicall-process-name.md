---
id: error-multicall-process-name
type: ErrorSignature
label: "multicall process name"
---

## Definition

OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.
