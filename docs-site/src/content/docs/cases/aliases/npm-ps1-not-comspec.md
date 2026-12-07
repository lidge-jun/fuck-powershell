---
title: "npm's .ps1 shim wins the PATH race and nothing can run it"
description: "Tool detection finds \"npm\" but every attempt to execute it fails: cmd.exe says it can't run the file, spawn calls error out, or execution policy blocks it. Meanwhile npm.cmd sits right next to it, working fine."
fp: {"id":"npm-ps1-not-comspec","category":"aliases","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-npm","label":"npm"},{"id":"command-get-command","label":"get command"}],"failsAs":[{"id":"error-pssecurityexception","label":"pssecurityexception"}],"mechanisms":[{"id":"mechanism-pathext-resolution","label":"pathext resolution"},{"id":"mechanism-execution-policy-gate","label":"execution policy gate"}],"fixes":[{"id":"workaround-get-command","label":"get command"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/380e26346e1b90824937ee409c4ddf40c1d57102","label":"lidge-jun/cli-jaw@380e26346e"}],"summary":"Tool detection finds \"npm\" but every attempt to execute it fails: cmd.exe says it can't run the file, spawn calls error out, or execution policy blocks it. Meanwhile npm.cmd sits right next to it, working fine.","fixAnchor":"workaround","src":"cases/windows/aliases/npm-ps1-not-comspec.md","related":[{"id":"execution-policy-file-block","category":"ci-agents","title":"Execution policy blocks your downloaded installer — irm | iex is the workaround, not a style choice","os":["windows"]},{"id":"path-dot-hijacks-bare-npm","category":"env-paths","title":"A '.' entry on PATH lets the repo you just opened execute its own npm","os":["windows","macos","linux"]},{"id":"pathext-exe-beats-cmd","category":"env-paths","title":"A sibling .exe silently beats your .cmd shim — PATHEXT rank order","os":["windows"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]}]}
---

## Symptom

Tool detection finds "npm" but every attempt to execute it fails: cmd.exe says
it can't run the file, spawn calls error out, or execution policy blocks it.
Meanwhile `npm.cmd` sits right next to it, working fine.

## Repro

```powershell
# npm installs THREE shims side by side: npm, npm.cmd, npm.ps1
Get-Command npm     # PowerShell may resolve npm.ps1 first
# cmd.exe /c npm.ps1  → not executable via ComSpec
# Restricted policy   → npm.ps1 blocked entirely
```

## Cause

npm ships `tool`, `tool.cmd`, and `tool.ps1` shims. `Get-Command` and PATHEXT
resolution can select the `.ps1`, which (a) execution policy may block, (b)
cmd.exe/ComSpec cannot execute, and (c) CreateProcess cannot launch directly.
The extensionless file is a POSIX sh script — equally unrunnable natively.

## Workaround

- Resolve explicitly in preference order `.exe` > `.cmd`, never `.ps1`:
  `Resolve-CommandPath @('npm.cmd','npm.exe','npm')` or
  `Get-Command npm -CommandType Application`.
- In spawn logic, treat `.ps1` as non-launchable (needs an interpreter);
  the referenced fix rejects it even when PATHEXT lists it.

## Sources

- [lidge-jun/cli-jaw@380e26346e](https://github.com/lidge-jun/cli-jaw/commit/380e26346e1b90824937ee409c4ddf40c1d57102)
