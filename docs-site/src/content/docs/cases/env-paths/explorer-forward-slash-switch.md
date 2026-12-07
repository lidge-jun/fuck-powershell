---
title: "Explorer can open the wrong folder when a Windows path contains forward slashes"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "explorer forward slash switch"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">interactive</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#explorer-slash-switch">explorer-slash-switch</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">explorer slash switch</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">explorer windows separators</span></span></div></div>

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

Historical comparison to try on Windows, not run for this draft. Create a folder
and a file in it, then compare the opened folder and selected file for each pair:

```powershell
New-Item -ItemType Directory C:\fpx-explorer-demo -ErrorAction Stop | Out-Null   # stops if it already exists
Set-Content C:\fpx-explorer-demo\sample.txt 'test'
& explorer.exe 'C:/fpx-explorer-demo'
& explorer.exe 'C:\fpx-explorer-demo'
& explorer.exe '/select,C:/fpx-explorer-demo/sample.txt'
& explorer.exe '/select,C:\fpx-explorer-demo\sample.txt'
```

Inspect the windows manually, then remove the folder with `Remove-Item -LiteralPath C:\fpx-explorer-demo -Recurse`; the source evidence does not establish the exact
result of this particular command on every Windows version.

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

## Refs

- <https://github.com/goat-si/goat/commit/2e8d70b2323a4a971d025a783a13713269515281>
- <https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L553-L560>
- <https://github.com/goat-si/goat/blob/2e8d70b2323a4a971d025a783a13713269515281/apps/server/src/process/externalLauncher.ts#L591-L593>
- <https://github.com/goat-si/goat/commit/617edab6539ee6573055dc9fc45fdeacdb12f673>
- <https://github.com/goat-si/goat/blob/617edab6539ee6573055dc9fc45fdeacdb12f673/apps/server/src/process/externalLauncher.test.ts#L204-L223>
