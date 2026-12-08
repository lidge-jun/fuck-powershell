---
id: mechanism-package-signature-update-check
type: Mechanism
label: "package updates must match the installed signature"
---

## Definition

The package manager rejects an update whose signing certificate differs from the installed package's with INSTALL_FAILED_UPDATE_INCOMPATIBLE; -r does not relax it, and per-machine debug keystores make builds differ.
