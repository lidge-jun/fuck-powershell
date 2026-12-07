---
id: mechanism-windows-temp-env-selection
type: Mechanism
label: "Windows temp directory environment selection differs"
---

## Definition

Some runtimes choose the Windows temporary directory from TEMP or TMP rather than TMPDIR, so redirecting only TMPDIR can leave temporary files in the inherited location.
