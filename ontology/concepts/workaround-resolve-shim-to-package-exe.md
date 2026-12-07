---
id: workaround-resolve-shim-to-package-exe
type: Workaround
label: "resolve shim to package exe"
---

## Definition

When a PATH lookup lands on an npm shim, read the shim's target and start the native exe that the package ships (after checking the package.json name and that the binary exists), instead of running the shim through a shell.
