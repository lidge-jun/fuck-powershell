---
title: "Detached Windows PowerShell can exit successfully without running its command"
description: "OBSERVED: the commit reports that Windows PowerShell started with Node's detached: true exited 0 without running its command; browser and Explorer reveal launches consequently failed. The source records the same…"
fp: {"id":"detached-powershell-exits-success-without-command","category":"exit-codes","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[],"mechanisms":[{"id":"mechanism-powershell-detached-command-not-run","label":"powershell detached command not run"}],"fixes":[{"id":"workaround-attached-powershell-unref","label":"attached powershell unref"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/40a7908df54d5069c93835032c9e955b56b55f1d","label":"goat-si/goat@40a7908df5"},{"url":"https://github.com/goat-si/goat/blob/40a7908df54d5069c93835032c9e955b56b55f1d/apps/server/src/process/externalLauncher.ts#L90-L102","label":"goat-si/goat: apps/server/src/process/externalLauncher.ts"},{"url":"https://github.com/goat-si/goat/pull/19656","label":"goat-si/goat#19656"},{"url":"https://nodejs.org/api/child_process.html#optionsdetached","label":"nodejs.org/api/child_process.html#optionsdetached"}],"summary":"OBSERVED: the commit reports that Windows PowerShell started with Node's detached: true exited 0 without running its command; browser and Explorer reveal launches consequently failed. The source records the same…","fixAnchor":"workaround","src":"cases/windows/exit-codes/detached-powershell-exits-success-without-command.md","related":[]}
---

## Symptom

OBSERVED: the commit reports that Windows PowerShell started with Node's `detached: true` exited 0 without running its command; browser and Explorer reveal launches consequently failed. The source records the same diagnosis. The report does not give a Windows build, PowerShell patch version, or a minimal failing command.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

This is a proposed comparison using Node on Windows, not the original incident. Save it as `compare.js` and run `node compare.js` from an interactive console. It uses a fresh temporary directory for each run and waits for the child before checking its marker.

```js
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

async function run(detached) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-detach-'));
  const marker = path.join(dir, 'marker.txt');
  const escaped = marker.replace(/'/g, "''");
  const command = `[IO.File]::WriteAllText('${escaped}', 'ran')`;
  const encoded = Buffer.from(command, 'utf16le').toString('base64');
  const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
  try {
    const child = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', encoded],
      { detached, stdio: 'ignore' });
    const result = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('close', (code, signal) => resolve({ code, signal }));
    });
    console.log({ detached, ...result, marker: fs.existsSync(marker) });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
(async () => { await run(true); await run(false); })().catch(console.error);
```

The reported pattern would be exit 0 with no marker in the detached run and a marker in the attached control. A different result does not refute the incident: its exact environment and command are not specified.

## Cause

Node's detached Windows launch creates a process independent of the parent's console. The commit associates this launch mode with PowerShell's failure to execute, but does not establish the internal reason. Do not infer that every detached PowerShell command or every Windows version behaves this way.

## Workaround

The fix starts native Windows PowerShell attached with ignored stdio and unrefs the child, so the launcher need not wait. If reliable completion matters, wait for an explicit result or marker and check the exit status; `unref()` alone does not establish success. Console visibility depends on the parent's launch context and should be tested separately.

## Verification note

No Windows reproduction was run for this draft. The commit says Windows PowerShell but does not record its exact version; `5.1` identifies the Windows PowerShell family used in the proposed comparison.

## Sources

- [goat-si/goat@40a7908df5](https://github.com/goat-si/goat/commit/40a7908df54d5069c93835032c9e955b56b55f1d)
- [goat-si/goat: apps/server/src/process/externalLauncher.ts](https://github.com/goat-si/goat/blob/40a7908df54d5069c93835032c9e955b56b55f1d/apps/server/src/process/externalLauncher.ts#L90-L102)
- [goat-si/goat#19656](https://github.com/goat-si/goat/pull/19656)
- [nodejs.org/api/child_process.html#optionsdetached](https://nodejs.org/api/child_process.html#optionsdetached)
