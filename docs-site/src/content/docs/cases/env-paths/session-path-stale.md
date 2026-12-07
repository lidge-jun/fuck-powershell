---
title: "Installed a tool, still 'not found' — your session's PATH is a snapshot"
description: "An installer runs winget install node (or similar), the install succeeds, and the very next line — node --version — fails with \"not recognized\". The user opens a NEW terminal and it works. Agents retry the install in a…"
fp: {"id":"session-path-stale","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","interactive","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-winget","label":"winget"},{"id":"command-node","label":"node"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-registry-env-snapshot","label":"registry env snapshot"}],"fixes":[{"id":"workaround-env-remerge","label":"env remerge"},{"id":"workaround-scope-read-path","label":"scope read path"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122","label":"lidge-jun/ima2-gen@1442bd1fa5"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/70f90fb225797a1c79a925f10d24bfc18ded87d5","label":"LilMGenius/show-me-the-env@70f90fb225"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/1afbf83ec072af0656f7d16bfa5d8b72a775c499","label":"LilMGenius/show-me-the-env@1afbf83ec0"}],"summary":"An installer runs winget install node (or similar), the install succeeds, and the very next line — node --version — fails with \"not recognized\". The user opens a NEW terminal and it works. Agents retry the install in a…","fixAnchor":"workaround","src":"cases/windows/env-paths/session-path-stale.md","related":[{"id":"envpath-pollutes-user","category":"env-paths","title":"Appending to $env:Path and saving to User PATH copies Machine PATH in","os":["windows"]},{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]},{"id":"msys-rewrites-slash-args","category":"args-quoting","title":"Git Bash rewrites /c into C:/ before the child sees it, so the cmd hop that fixed PowerShell breaks the moment bash is in the chain","os":["windows"]}]}
---

## Symptom

An installer runs `winget install node` (or similar), the install succeeds, and
the very next line — `node --version` — fails with "not recognized". The user
opens a NEW terminal and it works. Agents retry the install in a loop.

## Repro

```powershell
winget install OpenJS.NodeJS ; node --version
# 'node' is not recognized as the name of a cmdlet...
# New terminal: node --version → works.
```

## Cause

Installers write PATH to the REGISTRY (Machine/User scope). `$env:Path` is a
process-creation snapshot of that merge — it never refreshes itself. Everything
the current session spawns inherits the stale copy, so the just-installed tool
is invisible until a new process re-reads the registry.

## Workaround

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' +
            [Environment]::GetEnvironmentVariable('Path','User')
```

Re-merge from the registry after any install step (the referenced installer does
exactly this between winget and the first node call). Scope-read before writing,
per envpath-pollutes-user — the two traps are mirror images.

## Sources

- [lidge-jun/ima2-gen@1442bd1fa5](https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122)
- [LilMGenius/show-me-the-env@70f90fb225](https://github.com/LilMGenius/show-me-the-env/commit/70f90fb225797a1c79a925f10d24bfc18ded87d5)
- [LilMGenius/show-me-the-env@1afbf83ec0](https://github.com/LilMGenius/show-me-the-env/commit/1afbf83ec072af0656f7d16bfa5d8b72a775c499)
