---
title: "Explorer can open the wrong folder when a Windows path contains forward slashes"
description: "A launcher passes a valid-looking drive path such as C:/repo to Explorer and a folder opens, but it is not the requested folder. A reveal operation using /select may likewise need a Windows-style path."
fp: {"id":"explorer-forward-slash-switch","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-explorer","label":"explorer"}],"failsAs":[],"mechanisms":[{"id":"mechanism-explorer-slash-switch","label":"explorer slash switch"}],"fixes":[{"id":"workaround-explorer-windows-separators","label":"explorer windows separators"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/2e8d70b2323a4a971d025a783a13713269515281","label":"goat-si/goat@2e8d70b232"},{"url":"https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L553-L560","label":"goat-si/goat: apps/server/src/process/externalLauncher.ts"},{"url":"https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L591-L593","label":"goat-si/goat: apps/server/src/process/externalLauncher.ts"},{"url":"https://github.com/goat-si/goat/commit/617edab6539ee6573055dc9fc45fdeacdb12f673","label":"goat-si/goat@617edab653"},{"url":"https://github.com/goat-si/goat/blob/617edab6539ee6573055dc9fc45fdeacdb12f673/apps/server/src/process/externalLauncher.test.ts#L204-L223","label":"goat-si/goat: apps/server/src/process/externalLauncher.test.ts"}],"summary":"A launcher passes a valid-looking drive path such as C:/repo to Explorer and a folder opens, but it is not the requested folder. A reveal operation using /select may likewise need a Windows-style path.","fixAnchor":"workaround","src":"cases/windows/env-paths/explorer-forward-slash-switch.md","related":[]}
---

## Symptom

A launcher passes a valid-looking drive path such as `C:/repo` to Explorer and a
folder opens, but it is not the requested folder. A reveal operation using
`/select` may likewise need a Windows-style path.

OBSERVED in source, not as a recorded live run: GOAT's folder-launch comment says
“Explorer reads `/` as a switch” and “silently opens a default folder instead of
the target.” Its reveal test comments that Explorer's `/select` requires Windows
separators. The tests inspect launch arguments; they do not establish a real
Explorer outcome.

## Repro

Historical comparison to try on Windows, not run for this draft. Everything lives in a new temporary folder:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-explorer-" + [guid]::NewGuid().ToString("N")))
$f = Join-Path $d 'sample.txt'
Set-Content -LiteralPath $f -Value 'test'
& explorer.exe ($d.FullName.Replace('\', '/'))
& explorer.exe $d.FullName
& explorer.exe ('/select,' + $f.Replace('\', '/'))
& explorer.exe ('/select,' + $f)
```

Inspect the windows manually, then remove the folder with `Remove-Item -LiteralPath $d -Recurse`. The source evidence does not establish the exact result of this particular command on every Windows version.

## Cause

INFERRED from the source comment: Explorer's command-line interpretation of `/`
as switch syntax conflicts with forward slashes embedded in a path argument.
The `/select` source comment identifies the same separator boundary for reveal;
the exact parsing of that form has not been independently verified here.

## Workaround

At the Explorer invocation boundary, convert forward slashes in the Windows
filesystem path to backslashes before building the folder or `/select` argument.
GOAT does this with `target.replaceAll("/", "\\")`; retain the `/select` switch
itself. Apply the conversion to the path, not arbitrary command-line options.

## Verification note

No Windows reproduction was run in this round. The source comments describe the
failure and intended fix; the argument tests mock the Explorer launch. Both the
sample commands and the precise parser explanation remain to be verified on Windows.

## Sources

- [goat-si/goat@2e8d70b232](https://github.com/goat-si/goat/commit/2e8d70b2323a4a971d025a783a13713269515281)
- [goat-si/goat: apps/server/src/process/externalLauncher.ts](https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L553-L560)
- [goat-si/goat: apps/server/src/process/externalLauncher.ts](https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L591-L593)
- [goat-si/goat@617edab653](https://github.com/goat-si/goat/commit/617edab6539ee6573055dc9fc45fdeacdb12f673)
- [goat-si/goat: apps/server/src/process/externalLauncher.test.ts](https://github.com/goat-si/goat/blob/617edab6539ee6573055dc9fc45fdeacdb12f673/apps/server/src/process/externalLauncher.test.ts#L204-L223)
