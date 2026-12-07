---
id: mechanism-git-windows-global-config-nul
type: Mechanism
label: "Git for Windows can reject NUL as the global config file"
---

## Definition

Git for Windows 2.56 was reported to reject GIT_CONFIG_GLOBAL=NUL with "unable to access NUL: Invalid argument", while /dev/null, which its compatibility layer maps to the null device, works.
