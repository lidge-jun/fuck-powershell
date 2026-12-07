---
title: "A sibling .exe silently beats your .cmd shim — PATHEXT rank order"
description: "A wrapper that rewrites tool.cmd works for months. Then an updater drops tool.exe in the SAME directory and every invocation silently bypasses the wrapper — no error, just the unwrapped binary running."
fp: {"id":"pathext-exe-beats-cmd","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-pathext-resolution","label":"pathext resolution"}],"fixes":[{"id":"workaround-shim-all-siblings","label":"shim all siblings"},{"id":"workaround-get-command","label":"get command"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/1b626e4f8120d47ba40ded812ca300acb9ac1a94","label":"lidge-jun/opencodex@1b626e4f81"}],"summary":"A wrapper that rewrites tool.cmd works for months. Then an updater drops tool.exe in the SAME directory and every invocation silently bypasses the wrapper — no error, just the unwrapped binary running.","fixAnchor":"workaround","src":"cases/windows/env-paths/pathext-exe-beats-cmd.md","related":[{"id":"path-dot-hijacks-bare-npm","category":"env-paths","title":"A '.' entry on PATH lets the repo you just opened execute its own npm","os":["windows","macos","linux"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"npm-ps1-not-comspec","category":"aliases","title":"npm's .ps1 shim wins the PATH race and nothing can run it","os":["windows"]}]}
---

## Symptom

A wrapper that rewrites `tool.cmd` works for months. Then an updater drops
`tool.exe` in the SAME directory and every invocation silently bypasses the
wrapper — no error, just the unwrapped binary running.

## Repro

```powershell
$env:PATHEXT   # .COM;.EXE;.BAT;.CMD;...  ← .EXE outranks .CMD
# dir with both tool.exe and tool.cmd → "tool" resolves to tool.exe, always.
```

## Cause

PATHEXT is an ordered list. Extensionless resolution tries `.COM`, then
`.EXE`, then `.BAT`/`.CMD` — within the same PATH entry. A shim strategy that
only owns the `.cmd` name is one updater run away from being invisible.

## Workaround

- Shim ALL launchable siblings (or rename/refresh the `.exe` too, as the
  referenced fix does).
- Detection: after installing a shim, resolve the bare name again and verify it
  lands on your shim.

## Sources

- [lidge-jun/opencodex@1b626e4f81](https://github.com/lidge-jun/opencodex/commit/1b626e4f8120d47ba40ded812ca300acb9ac1a94)
