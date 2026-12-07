---
title: "> /dev/null creates a literal file (or kills CI) on Windows"
description: "A cross-platform script silences output with > /dev/null 2>&1. On Windows the job fails outright, or a mysterious file named dev (or a \\dev\\null path error) appears. Windows-only CI lanes go red while every POSIX lane…"
fp: {"id":"dev-null-redirect","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["ci","script","agent"],"source":"third-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-out-file","label":"out file"}],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-posix-dev-null","label":"posix dev null"}],"fixes":[{"id":"workaround-dollar-null-redirect","label":"dollar null redirect"}],"unsafe":[],"refs":[{"url":"https://github.com/adourish/robodog/commit/ecdc052ffbb3cede9526ae7001d21acf8f8f7f8b","label":"adourish/robodog@ecdc052ffb"}],"summary":"A cross-platform script silences output with > /dev/null 2>&1. On Windows the job fails outright, or a mysterious file named dev (or a \\dev\\null path error) appears. Windows-only CI lanes go red while every POSIX lane…","fixAnchor":"workaround","src":"cases/windows/streams/dev-null-redirect.md","related":[{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"msys-path-to-native-process","category":"env-paths","title":"A shell drive path passed as data is not a native Windows path","os":["windows"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]}]}
---

## Symptom

A cross-platform script silences output with `> /dev/null 2>&1`. On Windows the
job fails outright, or a mysterious file named `dev` (or a `\dev\null` path error)
appears. Windows-only CI lanes go red while every POSIX lane stays green.

## Repro

```powershell
cmd-that-writes-stderr 2>/dev/null
# out-file : Could not find a part of the path 'C:\dev\null'
```

## Cause

`/dev/null` is a POSIX device path. PowerShell treats it as a relative file path
under the current drive; there is no `C:\dev\null`, so redirection either errors
or creates unexpected files. The robodog project hit exactly this class of bug and
shipped an auto-translation layer converting `2>nul` / `2>/dev/null` to `2>$null`
with regression tests (see ref).

## Workaround

- PowerShell-native: redirect to `$null` (`2>$null`, `*> $null`) or pipe to
  `Out-Null`.
- Cross-platform scripts: branch on platform, or use the runtime's null device
  abstraction instead of a hardcoded path.

## Sources

- [adourish/robodog@ecdc052ffb](https://github.com/adourish/robodog/commit/ecdc052ffbb3cede9526ae7001d21acf8f8f7f8b)
