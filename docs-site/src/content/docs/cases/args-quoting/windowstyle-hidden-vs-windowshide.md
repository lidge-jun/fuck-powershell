---
title: "-WindowStyle Hidden still flashes a console window"
description: "A background service launches powershell.exe -WindowStyle Hidden -Command ... for a quick lookup, and users see a console window flash on screen anyway — sometimes stealing focus mid-typing. The flag looks correct; the…"
fp: {"id":"windowstyle-hidden-vs-windowshide","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[],"mechanisms":[{"id":"mechanism-console-allocation","label":"console allocation"}],"fixes":[{"id":"workaround-create-no-window","label":"create no window"}],"unsafe":[{"id":"workaround-windowstyle-hidden","label":"windowstyle hidden"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/93a083d1fc0a28853dc3eb385bf55e16af9e5b7f","label":"lidge-jun/opencodex@93a083d1fc"},{"url":"https://github.com/lidge-jun/opencodex/commit/26dc5aa2b78bf902b8b27a122d6ada1bd2184906","label":"lidge-jun/opencodex@26dc5aa2b7"},{"url":"https://github.com/lidge-jun/opencodex/commit/0757b10e8f6cb96587e18a515758b9181948a674","label":"lidge-jun/opencodex@0757b10e8f"},{"url":"https://github.com/lidge-jun/opencodex/commit/2435836dd0460ab33394a80b1c29777ddfbfdee6","label":"lidge-jun/opencodex@2435836dd0"}],"summary":"A background service launches powershell.exe -WindowStyle Hidden -Command ... for a quick lookup, and users see a console window flash on screen anyway — sometimes stealing focus mid-typing. The flag looks correct; the…","fixAnchor":"workaround","src":"cases/windows/args-quoting/windowstyle-hidden-vs-windowshide.md","related":[{"id":"detached-child-console-windows","category":"ci-agents","title":"a detached background process has no console, so every console program it starts opens its own empty Windows Terminal window","os":["windows"]},{"id":"scheduled-console-host-allocates-console","category":"ci-agents","title":"a logon scheduled task that starts a console program gets a console window, and the manifest fix works only on Windows 11 24H2 and later","os":["windows"]}]}
---

## Symptom

A background service launches `powershell.exe -WindowStyle Hidden -Command ...`
for a quick lookup, and users see a console window flash on screen anyway —
sometimes stealing focus mid-typing. The flag looks correct; the window appears
regardless.

## Repro

```powershell
# From a console-less parent (a GUI app or service):
powershell.exe -WindowStyle Hidden -Command "whoami"
# A new console window is allocated and briefly visible.
```

## Cause

`powershell.exe` is a console-subsystem binary. When its parent has no console,
Windows allocates a brand-new console at process creation — BEFORE PowerShell
ever parses `-WindowStyle Hidden`. The flag hides the window only after startup,
which is why it flashes. Suppression must happen at the Win32 level:
CREATE_NO_WINDOW (`windowsHide: true` in Node/Bun spawn options).

## Workaround

- Set `windowsHide: true` (CREATE_NO_WINDOW) in the spawning runtime; treat
  `-WindowStyle Hidden` as a cosmetic hint, not a suppression mechanism.
- The referenced production fix moved identity/CIM lookups to `windowsHide`
  after user-visible console flashes (#1236).

## Sources

- [lidge-jun/opencodex@93a083d1fc](https://github.com/lidge-jun/opencodex/commit/93a083d1fc0a28853dc3eb385bf55e16af9e5b7f)
- [lidge-jun/opencodex@26dc5aa2b7](https://github.com/lidge-jun/opencodex/commit/26dc5aa2b78bf902b8b27a122d6ada1bd2184906)
- [lidge-jun/opencodex@0757b10e8f](https://github.com/lidge-jun/opencodex/commit/0757b10e8f6cb96587e18a515758b9181948a674)
- [lidge-jun/opencodex@2435836dd0](https://github.com/lidge-jun/opencodex/commit/2435836dd0460ab33394a80b1c29777ddfbfdee6)
