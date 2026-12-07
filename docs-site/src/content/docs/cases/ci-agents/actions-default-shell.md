---
title: "GitHub Actions on Windows defaults to PowerShell — your bash-ism dies quietly"
description: "A workflow step that works on ubuntu-latest fails on windows-latest with baffling errors: && chains behave oddly, export FOO=bar does nothing, 2>/dev/null throws path errors, heredocs are syntax errors. Nothing in the…"
fp: {"id":"actions-default-shell","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["ci","agent"],"source":"third-party","repro":"verified","affects":[{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-actions-runner","label":"actions runner"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-export","label":"export"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"},{"id":"error-parsererror","label":"parsererror"}],"mechanisms":[{"id":"mechanism-default-shell-selection","label":"default shell selection"}],"fixes":[{"id":"workaround-explicit-shell","label":"explicit shell"}],"unsafe":[],"refs":[{"url":"https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04","label":"parsaesmaili038/ticketing-v1@d5a4d513e3"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/43a935f9bc9b785dcde31390eaf27b6990e0d8cd","label":"lidge-jun/ima2-gen@43a935f9bc"},{"url":"https://github.com/adourish/robodog/commit/ecdc052ffbb3cede9526ae7001d21acf8f8f7f8b","label":"adourish/robodog@ecdc052ffb"}],"summary":"A workflow step that works on ubuntu-latest fails on windows-latest with baffling errors: && chains behave oddly, export FOO=bar does nothing, 2>/dev/null throws path errors, heredocs are syntax errors. Nothing in the…","fixAnchor":"workaround","src":"cases/windows/ci-agents/actions-default-shell.md","related":[{"id":"npm-script-runs-under-cmd","category":"ci-agents","title":"your npm script is a bash one-liner everywhere and a literal filename on Windows, so the release silently ships without its Windows artifact","os":["windows"]},{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"ps-quoted-path-is-expression","category":"args-quoting","title":"a quoted path at the start of a line is an expression, not a command, so the line your tool emits runs under cmd.exe and dies under both PowerShells","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]}]}
---

## Symptom

A workflow step that works on ubuntu-latest fails on windows-latest with baffling
errors: `&&` chains behave oddly, `export FOO=bar` does nothing, `2>/dev/null`
throws path errors, heredocs are syntax errors. Nothing in the step changed —
only the runner OS.

## Repro

```yaml
jobs:
  win:
    runs-on: windows-latest
    steps:
      - run: export MY_VAR=1 && echo "$MY_VAR" > /dev/null
      # windows-latest default shell is pwsh:
      # 'export' is not recognized / cannot find path 'C:\dev\null'
```

## Cause

On Windows runners the default `run:` shell is `pwsh` (and `shell: powershell`
selects 5.1 — a different runtime again; see the versions category). Every POSIX
idiom in the step body is suddenly PowerShell input. Coding agents make the same
mistake in reverse: they generate bash-flavored one-liners and hand them to a
Windows host whose remote shell is PowerShell. Both referenced commits are
production fixes for this class of failure — one migrating a Windows workflow to
explicit `pwsh` + encoding-safe cmdlets, one auto-translating POSIX null-device
redirects that agents kept emitting.

## Workaround

- Declare the shell per step explicitly: `shell: bash` (Git Bash exists on
  runners) or `shell: pwsh` — never rely on the default.
- Keep Windows steps PowerShell-native; do not paste POSIX one-liners.
- For agents: detect the target shell before generating commands, and load the
  powershell-landmines skill rules (rules 1-2, 7).

## Sources

- [parsaesmaili038/ticketing-v1@d5a4d513e3](https://github.com/parsaesmaili038/ticketing-v1/commit/d5a4d513e34d557f345b41d9e1b9fdd2806d4a04)
- [lidge-jun/ima2-gen@43a935f9bc](https://github.com/lidge-jun/ima2-gen/commit/43a935f9bc9b785dcde31390eaf27b6990e0d8cd)
- [adourish/robodog@ecdc052ffb](https://github.com/adourish/robodog/commit/ecdc052ffbb3cede9526ae7001d21acf8f8f7f8b)
