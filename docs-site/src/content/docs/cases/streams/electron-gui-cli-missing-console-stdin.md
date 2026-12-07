---
title: "Electron GUI executable used as a CLI can have no console stdin"
description: "streams landmine — silent (both)"
sidebar:
  label: "electron gui cli missing console stdin"
---

<p class="case-eyebrow">streams · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">interactive</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#electron-gui-console-stdin">electron-gui-console-stdin</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">electron gui console stdin</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">reopen console input</span></span></div></div>

## Symptom

OBSERVED in the source comment for the desktop CLI launcher: Electron's Windows executable leaves stdin unset while stdout and stderr point to the parent console; "prompts see no terminal" and interactive children have nothing to read. The accompanying test checks a predicate using simulated platform and descriptor state; it does not run Electron or verify console input.

## Repro

A proposed independent check on Windows, from an interactive PowerShell console with Node and Electron installed locally. Save this as `probe.js` in a new temporary folder (for example `$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-electron-" + [guid]::NewGuid().ToString("N")))`):

```js
const fs = require('node:fs');
try { fs.fstatSync(0); console.log('fd 0 open'); }
catch (e) { console.log('fd 0 unavailable:', e.code); }
console.log('stdin TTY:', process.stdin.isTTY, 'stdout TTY:', process.stdout.isTTY);
if (process.stdin.isTTY) process.stdin.once('data', d => console.log('input:', d.toString()));
```

Run `node $d\probe.js`, then save any current value with `$prev = $env:ELECTRON_RUN_AS_NODE`, set `$env:ELECTRON_RUN_AS_NODE='1'` and run `& .\node_modules\electron\dist\electron.exe $d\probe.js` from your Electron project. Compare the descriptors and enter a line when requested. Also compare a redirected-input run; behavior may depend on Electron version and launcher. Restore it afterward with `$env:ELECTRON_RUN_AS_NODE = $prev` (an empty value removes it), and the folder with `Remove-Item -LiteralPath $d -Recurse`.

## Cause

INFERRED from the launcher source: GUI-subsystem Electron in this launch configuration can have console output without a usable input descriptor. A console attached to output does not by itself prove fd 0 is valid. The source does not establish behavior for every Electron version or launch method.

## Workaround

For a known interactive desktop CLI launch, check that fd 0 is absent and stdout is a terminal before opening the Windows console input device `\\.\CONIN$`. Verify the new descriptor is a TTY, construct a readable TTY stream before consumers access stdin, and explicitly pass that descriptor to interactive children. Preserve existing piped or redirected stdin and avoid applying this to noninteractive backend or IPC paths. The linked implementation guards on a launcher marker and closes an opened descriptor if it is not a TTY.

## Verification note

No Windows reproduction was run in this drafting round. The probe and Electron version sensitivity remain unverified; the quoted symptom is a source comment, not a captured failure transcript.

## Refs

- <https://github.com/goat-si/goat/commit/c0de6bd1b14b2d4c25a777589335ec19bde78f99>
- <https://github.com/goat-si/goat/blob/c0de6bd1b14b2d4c25a777589335ec19bde78f99/apps/server/src/cli/consoleStdin.ts#L7-L15>
- <https://github.com/goat-si/goat/blob/c0de6bd1b14b2d4c25a777589335ec19bde78f99/apps/server/src/cli/consoleStdin.ts#L41-L77>
- <https://github.com/goat-si/goat/blob/c0de6bd1b14b2d4c25a777589335ec19bde78f99/apps/server/src/cli/consoleStdin.test.ts#L5-L31>
