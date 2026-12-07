---
id: mechanism-git-windows-global-config-nul
type: Mechanism
label: "Git for Windows can reject NUL as the global config file"
---

## Definition

The commit reports that Git for Windows rejects the Windows device spelling in this config-path use while its compatibility layer maps `/dev/null` to its null device; it does not identify the exact rejection implementation.
