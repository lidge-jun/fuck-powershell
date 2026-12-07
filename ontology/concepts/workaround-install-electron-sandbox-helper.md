---
id: workaround-install-electron-sandbox-helper
type: Workaround
label: "install electron sandbox helper"
---

## Definition

Use the distribution's trusted Electron package installation or, where appropriate and authorized, configure the trusted helper with root ownership and mode 4755 as in the cited setup. Setuid has security consequences: use only a trusted, correctly installed helper. Other hosts may support a different sandbox mechanism.
