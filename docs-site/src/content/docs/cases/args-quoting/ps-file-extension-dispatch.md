---
title: "powershell -File refuses scripts that aren't named .ps1"
description: "A bootstrap downloads an installer script to a temp file and runs it with powershell -File $tmpfile. On Windows it fails with \"the file ... is not recognized as a PowerShell script\" — because the temp file was created…"
fp: {"id":"ps-file-extension-dispatch","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[{"id":"error-not-a-powershell-script","label":"not a powershell script"}],"mechanisms":[{"id":"mechanism-extension-dispatch","label":"extension dispatch"}],"fixes":[{"id":"workaround-shell-matching-suffix","label":"shell matching suffix"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/0efd755ed938e13bb527105fd83500ad1001d0e6","label":"lidge-jun/cli-jaw@0efd755ed9"},{"url":"https://github.com/lidge-jun/opencodex/commit/b63f5c80fa4bff17e8dc7ad7c8ed666faaf3d29e","label":"lidge-jun/opencodex@b63f5c80fa"}],"summary":"A bootstrap downloads an installer script to a temp file and runs it with powershell -File $tmpfile. On Windows it fails with \"the file ... is not recognized as a PowerShell script\" — because the temp file was created…","fixAnchor":"workaround","src":"cases/windows/args-quoting/ps-file-extension-dispatch.md","related":[]}
---

## Symptom

A bootstrap downloads an installer script to a temp file and runs it with
`powershell -File $tmpfile`. On Windows it fails with "the file ... is not
recognized as a PowerShell script" — because the temp file was created with a
`.sh` (or extensionless) name by cross-platform code.

## Repro

```powershell
Copy-Item installer.ps1 installer.sh
powershell -File .\installer.sh
# Processing -File 'installer.sh' failed: the file does not have a '.ps1' extension.
```

## Cause

`powershell -File` / `pwsh -File` dispatch on the FILENAME EXTENSION, not the
content. Anything not ending in .ps1 is rejected before parsing. Cross-platform
download helpers that default temp suffixes to .sh silently arm this on the
Windows branch.

## Workaround

- Choose the temp suffix by target shell: `.ps1` when the launcher is
  PowerShell, `.sh` for POSIX. The referenced fix does exactly this
  (suffix = shell === 'powershell' ? 'ps1' : 'sh').

## Sources

- [lidge-jun/cli-jaw@0efd755ed9](https://github.com/lidge-jun/cli-jaw/commit/0efd755ed938e13bb527105fd83500ad1001d0e6)
- [lidge-jun/opencodex@b63f5c80fa](https://github.com/lidge-jun/opencodex/commit/b63f5c80fa4bff17e8dc7ad7c8ed666faaf3d29e)
