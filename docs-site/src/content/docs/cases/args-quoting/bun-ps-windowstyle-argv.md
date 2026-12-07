---
title: "Bun rejects powershell.exe argv containing -WindowStyle Hidden"
description: "PowerShell-based SID/process lookups and cleanup routines silently do nothing under Bun on Windows. No error surfaces in the happy path; the spawn itself failed before -Command ever ran."
fp: {"id":"bun-ps-windowstyle-argv","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-bun","label":"bun"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[],"mechanisms":[{"id":"mechanism-bun-windowstyle-argv-reject","label":"bun windowstyle argv reject"}],"fixes":[{"id":"workaround-create-no-window","label":"create no window"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/0a904776160ea2954fbad1276b112f2c06ddfbae","label":"lidge-jun/opencodex@0a90477616"},{"url":"https://github.com/lidge-jun/opencodex/commit/393d72a779e92b3116b854d714916704756d8110","label":"lidge-jun/opencodex@393d72a779"},{"url":"https://github.com/lidge-jun/opencodex/commit/af1229de8ebd463ca5faf70fa7fc02f94c81890c","label":"lidge-jun/opencodex@af1229de8e"}],"summary":"PowerShell-based SID/process lookups and cleanup routines silently do nothing under Bun on Windows. No error surfaces in the happy path; the spawn itself failed before -Command ever ran.","fixAnchor":"workaround","src":"cases/windows/args-quoting/bun-ps-windowstyle-argv.md","related":[]}
---

## Symptom

PowerShell-based SID/process lookups and cleanup routines silently do nothing
under Bun on Windows. No error surfaces in the happy path; the spawn itself
failed before `-Command` ever ran.

## Repro

```js
// Bun 1.3.14, Windows
Bun.spawn(["powershell.exe", "-WindowStyle", "Hidden", "-Command", "whoami"]);
// spawn fails before PowerShell runs (#1589) — remove the -WindowStyle pair:
Bun.spawn(["powershell.exe", "-Command", "whoami"], { windowsHide: true }); // works
```

## Cause

A Bun 1.3.14 Windows spawn bug: the adjacent `"-WindowStyle", "Hidden"` argv
pair to `powershell.exe` makes process creation itself fail. Combined with the
flag being useless for console suppression anyway (see
windowstyle-hidden-vs-windowshide), keeping it in argv is all cost, no benefit.

## Workaround

- Strip `-WindowStyle Hidden` from every direct PowerShell argv; rely on
  `windowsHide: true` (CREATE_NO_WINDOW).
- Script-internal `Start-Process -WindowStyle Hidden` is a different construct
  and remains fine.
- The fix added a sweep test forbidding the argv pair across the codebase.

## Sources

- [lidge-jun/opencodex@0a90477616](https://github.com/lidge-jun/opencodex/commit/0a904776160ea2954fbad1276b112f2c06ddfbae)
- [lidge-jun/opencodex@393d72a779](https://github.com/lidge-jun/opencodex/commit/393d72a779e92b3116b854d714916704756d8110)
- [lidge-jun/opencodex@af1229de8e](https://github.com/lidge-jun/opencodex/commit/af1229de8ebd463ca5faf70fa7fc02f94c81890c)
