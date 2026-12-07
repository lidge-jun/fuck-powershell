---
title: "exit 1 inside irm | iex kills the user's terminal"
description: "A user runs the documented one-liner irm https://example.com/install.ps1 | iex. The installer hits an error path with exit 1 — and the user's ENTIRE interactive PowerShell session closes. No error message survives; the…"
fp: {"id":"irm-iex-kills-host","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["interactive","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"}],"invokes":[{"id":"command-irm","label":"irm"},{"id":"command-iex","label":"iex"}],"failsAs":[{"id":"error-terminal-killed","label":"terminal killed"}],"mechanisms":[{"id":"mechanism-iex-session","label":"iex session"}],"fixes":[{"id":"workaround-throw-not-exit","label":"throw not exit"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/514f9a9cd0f3d40e37578fa641c33dec9aadff37","label":"lidge-jun/cli-jaw@514f9a9cd0"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/71dcfdd7a41f0b1d7b0bb489b883324d43eb6157","label":"lidge-jun/cli-jaw@71dcfdd7a4"}],"summary":"A user runs the documented one-liner irm https://example.com/install.ps1 | iex. The installer hits an error path with exit 1 — and the user's ENTIRE interactive PowerShell session closes. No error message survives; the…","fixAnchor":"workaround","src":"cases/windows/exit-codes/irm-iex-kills-host.md","related":[{"id":"piped-iex-drops-params","category":"args-quoting","title":"irm | iex cannot pass parameters — your -Switch goes to iex, not the script","os":["windows"]}]}
---

## Symptom

A user runs the documented one-liner `irm https://example.com/install.ps1 | iex`.
The installer hits an error path with `exit 1` — and the user's ENTIRE
interactive PowerShell session closes. No error message survives; the window is
just gone.

## Repro

```powershell
# In an interactive session:
"exit 1" | iex        # your terminal closes.
# vs
powershell -File failing.ps1   # child exits 1; your session survives.
```

## Cause

`iex` runs the script text in the CURRENT session, so `exit` terminates the
caller's host — the interactive terminal for the copy-paste install flow. The
same script under `-File` gets its own process, where `exit N` is the correct
way to return a code. One script, two execution models, opposite semantics.

## Workaround

- Fail with `throw` (catchable, survivable under `iex`) instead of `exit`.
  Under `-File`, an uncaught throw still yields a non-zero exit code.
- The referenced fix replaced every error-path `exit 1` with a `throw` in a
  `Stop-Install` helper, keeping both distribution modes correct — and pinned
  it with a throw-vs-exit contract test suite.

## Sources

- [lidge-jun/cli-jaw@514f9a9cd0](https://github.com/lidge-jun/cli-jaw/commit/514f9a9cd0f3d40e37578fa641c33dec9aadff37)
- [lidge-jun/cli-jaw@71dcfdd7a4](https://github.com/lidge-jun/cli-jaw/commit/71dcfdd7a41f0b1d7b0bb489b883324d43eb6157)
