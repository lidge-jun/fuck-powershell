---
title: "command -v silently reports every tool as missing"
description: "An agent (or a ported bash script) probes for a tool with command -v foo under PowerShell. The probe prints nothing and the script concludes the tool is missing — even though it is installed and on PATH. Installs get…"
fp: {"id":"command-v-noop","category":"aliases","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-command","label":"command"},{"id":"command-get-command","label":"get command"}],"failsAs":[],"mechanisms":[{"id":"mechanism-absent-builtin-noop","label":"absent builtin noop"}],"fixes":[{"id":"workaround-get-command","label":"get command"},{"id":"workaround-lastexitcode-gate","label":"lastexitcode gate"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/ba1c157950b467719ad2d47ae9eda0c2514d67ad","label":"lidge-jun/cli-jaw@ba1c157950"}],"summary":"An agent (or a ported bash script) probes for a tool with command -v foo under PowerShell. The probe prints nothing and the script concludes the tool is missing — even though it is installed and on PATH. Installs get…","fixAnchor":"workaround","src":"cases/windows/aliases/command-v-noop.md","related":[]}
---

## Symptom

An agent (or a ported bash script) probes for a tool with `command -v foo` under
PowerShell. The probe prints nothing and the script concludes the tool is
missing — even though it is installed and on PATH. Installs get re-run,
bootstraps loop, "missing dependency" errors lie.

## Repro

```powershell
command -v git      # prints nothing, no error, $? stays true
Get-Command git     # works: CommandType Application, path shown
```

## Cause

PowerShell has no `command` builtin. Depending on parse context, `command -v git`
either matches nothing quietly or binds to unrelated tokens; it raises no error
and sets no useful exit state. The bash idiom fails in the WORST way: silently,
with a plausible-looking negative result.

## Workaround

- Probe with `Get-Command <tool> -ErrorAction SilentlyContinue` (null check) or
  simply run `<tool> --version` and check `$LASTEXITCODE`.
- Agent prompts targeting Windows must map `command -v` → `Get-Command`; the
  referenced commit ships that rule as a documented shell-hazard contract.

## Sources

- [lidge-jun/cli-jaw@ba1c157950](https://github.com/lidge-jun/cli-jaw/commit/ba1c157950b467719ad2d47ae9eda0c2514d67ad)
