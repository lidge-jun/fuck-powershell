---
title: "VAR=value cmd is not cmd.exe syntax — npm scripts break on Windows"
description: "A package.json script like \"test\": \"NODEENV=test node run.js\" works for every contributor — until the first Windows contributor runs it: 'NODEENV' is not recognized as an internal or external command."
fp: {"id":"cmd-posix-env-prefix","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-npm","label":"npm"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-posix-inline-env","label":"posix inline env"}],"fixes":[{"id":"workaround-node-env-wrapper","label":"node env wrapper"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8","label":"lidge-jun/cli-jaw@0c20c014e4"}],"summary":"A package.json script like \"test\": \"NODEENV=test node run.js\" works for every contributor — until the first Windows contributor runs it: 'NODEENV' is not recognized as an internal or external command.","fixAnchor":"workaround","src":"cases/windows/ci-agents/cmd-posix-env-prefix.md","related":[{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]},{"id":"msys-rewrites-slash-args","category":"args-quoting","title":"Git Bash rewrites /c into C:/ before the child sees it, so the cmd hop that fixed PowerShell breaks the moment bash is in the chain","os":["windows"]},{"id":"actions-default-shell","category":"ci-agents","title":"GitHub Actions on Windows defaults to PowerShell — your bash-ism dies quietly","os":["windows"]}]}
---

## Symptom

A package.json script like `"test": "NODE_ENV=test node run.js"` works for
every contributor — until the first Windows contributor runs it:
'NODE_ENV' is not recognized as an internal or external command.

## Repro

```
# cmd.exe (npm's default script shell on Windows):
NODE_ENV=test node run.js
# 'NODE_ENV' is not recognized as an internal or external command
```

## Cause

VAR=value cmd is POSIX per-command environment syntax. cmd.exe has no such
form — it tries to execute the literal token NODE_ENV=test as a program. npm
runs scripts through cmd.exe on Windows, so the POSIX prefix silently
platform-locks the script.

## Workaround

- Route env-setting through a tiny Node wrapper (the referenced
  run-with-env.mjs pattern) or cross-env.
- Or set variables inside the Node process; keep package.json scripts
  shell-neutral.

## Sources

- [lidge-jun/cli-jaw@0c20c014e4](https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8)
