---
title: "PowerShell 5.1 has no && or || — agents loop on parser errors"
description: "An AI agent (or a developer used to bash/pwsh 7) runs build.cmd && deploy.cmd in Windows PowerShell 5.1 and gets \"The token '&&' is not a valid statement separator in this version.\" Agents told to \"retry\" replay the…"
fp: {"id":"ps51-no-and-and","category":"versions","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","interactive","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"}],"invokes":[],"failsAs":[{"id":"error-parsererror","label":"parsererror"}],"mechanisms":[{"id":"mechanism-pipeline-chain-ops","label":"pipeline chain ops"}],"fixes":[{"id":"workaround-lastexitcode-gate","label":"lastexitcode gate"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/d44e5673529e25118f2dd4fef6f396b5612f140d","label":"lidge-jun/opencodex@d44e567352"}],"summary":"An AI agent (or a developer used to bash/pwsh 7) runs build.cmd && deploy.cmd in Windows PowerShell 5.1 and gets \"The token '&&' is not a valid statement separator in this version.\" Agents told to \"retry\" replay the…","fixAnchor":"workaround","src":"cases/windows/versions/ps51-no-and-and.md","related":[{"id":"ps-quoted-path-is-expression","category":"args-quoting","title":"a quoted path at the start of a line is an expression, not a command, so the line your tool emits runs under cmd.exe and dies under both PowerShells","os":["windows"]},{"id":"actions-default-shell","category":"ci-agents","title":"GitHub Actions on Windows defaults to PowerShell — your bash-ism dies quietly","os":["windows"]},{"id":"prepended-text-displaces-utf8-bom","category":"encoding","title":"Prepending text can move a UTF-8 BOM into a config document","os":["windows","macos"]}]}
---

## Symptom

An AI agent (or a developer used to bash/pwsh 7) runs `build.cmd && deploy.cmd`
in Windows PowerShell 5.1 and gets "The token '&&' is not a valid statement
separator in this version." Agents told to "retry" replay the same line and loop
forever on the identical parser error.

## Repro

```powershell
# Windows PowerShell 5.1
echo a && echo b
# ParserError: The token '&&' is not a valid statement separator in this version.
# pwsh 7: works (pipeline-chain operators were added in PowerShell 7).
```

## Cause

Pipeline-chain operators `&&`/`||` shipped in PowerShell 7. 5.1 treats them as
parser errors. The trap compounds for agents: `;` is NOT a substitute (it runs
the next statement unconditionally, losing the failure gate), and bash habits
like `cd /d` or heredocs also die in PS.

## Workaround

- Gate conditionally: `command1; if ($?) { command2 }` — or check
  `$LASTEXITCODE` for native commands.
- Agent system prompts targeting Windows hosts must ban `&&`/`||` for 5.1 and
  map POSIX recovery commands (cat/ls/grep) to PS equivalents
  (Get-Content/Get-ChildItem/Select-String). The referenced fix ships exactly
  that guidance into an agent bridge.

## Sources

- [lidge-jun/opencodex@d44e567352](https://github.com/lidge-jun/opencodex/commit/d44e5673529e25118f2dd4fef6f396b5612f140d)
