---
title: "The English word 'and' is not a statement separator"
description: "A user (or an agent-generated recovery message) pastes a line like \"remove the variable and set the new one\" written as actual commands joined by the word and — and PowerShell throws a baffling parameter-binding error…"
fp: {"id":"english-and-not-separator","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["interactive","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-remove-item","label":"remove item"}],"failsAs":[{"id":"error-parameterbinding","label":"parameterbinding"}],"mechanisms":[{"id":"mechanism-prose-as-argument","label":"prose as argument"}],"fixes":[{"id":"workaround-semicolon-separator","label":"semicolon separator"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/a00f1a4618c683e173af1e17ee06e4a25e0434a1","label":"lidge-jun/opencodex@a00f1a4618"}],"summary":"A user (or an agent-generated recovery message) pastes a line like \"remove the variable and set the new one\" written as actual commands joined by the word and — and PowerShell throws a baffling parameter-binding error…","fixAnchor":"workaround","src":"cases/windows/args-quoting/english-and-not-separator.md","related":[{"id":"curl-alias","category":"aliases","title":"curl silently becomes Invoke-WebRequest","os":["windows"]},{"id":"piped-iex-drops-params","category":"args-quoting","title":"irm | iex cannot pass parameters — your -Switch goes to iex, not the script","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]},{"id":"utf8-bom-still-breaks-grep","category":"encoding","title":"the recommended fix still breaks anchored grep - Out-File -Encoding utf8 writes a BOM, and utf8NoBOM does not exist on 5.1","os":["windows"]}]}
---

## Symptom

A user (or an agent-generated recovery message) pastes a line like
"remove the variable and set the new one" written as actual commands joined by
the word `and` — and PowerShell throws a baffling parameter-binding error on
the FIRST command, or silently binds `and` as an argument.

## Repro

```powershell
Remove-Item Env:CODEX_HOME -ErrorAction SilentlyContinue and $env:CODEX_HOME = "C:\new"
# 'and' plus everything after it binds into Remove-Item's argument list —
# one broken statement, not two commands.
```

## Cause

PowerShell has `-and` as a boolean operator inside expressions, but bare `and`
between commands is just another positional argument. Prose-style command
chaining parses as one statement. Documentation and agent prompts that render
"do X and do Y" as a single line produce copy-paste traps.

## Workaround

- Separate statements with `;` (unconditional) or check `$?`/use `if` for
  conditional chaining (5.1 has no `&&`).
- The referenced fix changed a shipped recovery one-liner from "... and ..." to
  "...; ..." exactly because users pasted it verbatim.

## Sources

- [lidge-jun/opencodex@a00f1a4618](https://github.com/lidge-jun/opencodex/commit/a00f1a4618c683e173af1e17ee06e4a25e0434a1)
