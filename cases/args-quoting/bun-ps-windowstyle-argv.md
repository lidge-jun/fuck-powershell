---
id: bun-ps-windowstyle-argv
title: "Bun rejects powershell.exe argv containing -WindowStyle Hidden"
category: args-quoting
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: verified
refs:
  - https://github.com/lidge-jun/opencodex/commit/0a904776160ea2954fbad1276b112f2c06ddfbae
  - https://github.com/lidge-jun/opencodex/commit/393d72a779e92b3116b854d714916704756d8110
  - https://github.com/lidge-jun/opencodex/commit/af1229de8ebd463ca5faf70fa7fc02f94c81890c
ontology:
  affects: [runtime-bun, shell-powershell-51, shell-pwsh-7, env-windows]
  invokes: [command-powershell]
  caused_by: [mechanism-bun-windowstyle-argv-reject]
  mitigated_by: [workaround-create-no-window]
---

# Bun rejects powershell.exe argv containing -WindowStyle Hidden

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
