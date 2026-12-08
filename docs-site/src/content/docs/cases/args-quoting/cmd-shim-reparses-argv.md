---
title: "argv to a .cmd shim is re-parsed by cmd.exe — untrusted text becomes commands"
description: "A tool passes user text (a prompt, a title, a model name) as an argument to a CLI installed as a .cmd shim on Windows. Text containing an ampersand, a pipe, or even a bare newline executes EXTRA COMMANDS at the tool's…"
fp: {"id":"cmd-shim-reparses-argv","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[],"mechanisms":[{"id":"mechanism-cmd-reparse","label":"cmd reparse"}],"fixes":[{"id":"workaround-stdin-payload","label":"stdin payload"},{"id":"workaround-strip-cmd-separators","label":"strip cmd separators"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/e8c9c53ca118cd6ef7eb43a8a672a9588581aa2d","label":"lidge-jun/cli-jaw@e8c9c53ca1"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/f363a71c043c5dc986081968e3f138a1c94203d0","label":"lidge-jun/cli-jaw@f363a71c04"},{"url":"https://github.com/goat-si/goat/commit/bd2346eda2e2c380d1844869c7fd16c279d2190f","label":"goat-si/goat@bd2346eda2"}],"summary":"A tool passes user text (a prompt, a title, a model name) as an argument to a CLI installed as a .cmd shim on Windows. Text containing an ampersand, a pipe, or even a bare newline executes EXTRA COMMANDS at the tool's…","fixAnchor":"workaround","src":"cases/windows/args-quoting/cmd-shim-reparses-argv.md","related":[{"id":"browser-env-cmd-wrapper-splits-url","category":"args-quoting","title":"BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &","os":["windows"]},{"id":"cmd-start-ampersand-splits","category":"args-quoting","title":"cmd /c start truncates your URL at the first &","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"shell-true-fallback-injects","category":"args-quoting","title":"the shell:true fallback you added to fix a spawn error turns any user text in argv into a second command","os":["windows","macos"]}]}
---

## Symptom

A tool passes user text (a prompt, a title, a model name) as an argument to a
CLI installed as a .cmd shim on Windows. Text containing an ampersand, a pipe,
or even a bare newline executes EXTRA COMMANDS at the tool's privileges.

## Repro

```js
// codex is codex.cmd on Windows; the .cmd launch goes through cmd.exe,
// which re-parses the whole line:
spawn("codex.cmd", ["exec", userText]);
// userText = "hello & calc.exe"  → calc runs.
// Newlines work too: cmd treats CR/LF as command boundaries.
```

## Cause

Launching a .cmd/.bat file ALWAYS involves cmd.exe, and cmd re-parses the
assembled command line — argv boundaries do not survive. Any untrusted byte
sequence containing cmd metacharacters (& | < > ^ % and CR/LF) escapes the
argument and becomes command syntax. This is the same mechanism Node hardened
with CVE-2024-27980 (EINVAL on naive .cmd spawn), but wrappers that route via
ComSpec re-open it.

## Workaround

- Put untrusted payloads on STDIN, never argv (the referenced fix moves the
  prompt to stdin "-").
- Before any ComSpec fallback, reject or strip command-separator bytes
  including CR/LF (the second referenced commit adds newlines to the separator
  set).

## Sources

- [lidge-jun/cli-jaw@e8c9c53ca1](https://github.com/lidge-jun/cli-jaw/commit/e8c9c53ca118cd6ef7eb43a8a672a9588581aa2d)
- [lidge-jun/cli-jaw@f363a71c04](https://github.com/lidge-jun/cli-jaw/commit/f363a71c043c5dc986081968e3f138a1c94203d0)
- [goat-si/goat@bd2346eda2](https://github.com/goat-si/goat/commit/bd2346eda2e2c380d1844869c7fd16c279d2190f)
