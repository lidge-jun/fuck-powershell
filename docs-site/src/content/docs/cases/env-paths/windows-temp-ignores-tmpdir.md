---
title: "Setting TMPDIR alone may not redirect Windows temporary files"
description: "OBSERVED: GOAT's commit changes its per-thread environment to set TEMP and TMP as well as TMPDIR; its source says Windows tools read TEMP and TMP. The commit does not include a captured standalone failure. INFERRED: a…"
fp: {"id":"windows-temp-ignores-tmpdir","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-temp-env-selection","label":"windows temp env selection"}],"fixes":[{"id":"workaround-set-windows-temp-env","label":"set windows temp env"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/689e60903b7260f6f4c810915562d78ab14e3ef8","label":"goat-si/goat@689e60903b"},{"url":"https://github.com/goat-si/goat/blob/689e60903b7260f6f4c810915562d78ab14e3ef8/packages/provider-core/src/server/mcpSession.ts#L198-L218","label":"goat-si/goat: packages/provider-core/src/server/mcpSession.ts"},{"url":"https://nodejs.org/api/os.html#ostmpdir","label":"nodejs.org/api/os.html#ostmpdir"}],"summary":"OBSERVED: GOAT's commit changes its per-thread environment to set TEMP and TMP as well as TMPDIR; its source says Windows tools read TEMP and TMP. The commit does not include a captured standalone failure. INFERRED: a…","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-temp-ignores-tmpdir.md","related":[]}
---

## Symptom

OBSERVED: GOAT's commit changes its per-thread environment to set `TEMP` and `TMP` as well as `TMPDIR`; its source says Windows tools read `TEMP` and `TMP`. The commit does not include a captured standalone failure. INFERRED: a child that selects the Windows temp directory can write outside the intended scratch directory when only `TMPDIR` is redirected.

## Repro

On Windows with Node installed, save as `temp-probe.cjs` and run `node temp-probe.cjs`. It starts separate processes so each reads its own environment. It prints the requested and selected paths; compare the first and second child results.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'temp-probe-'));
try {
  for (const [label, extra] of [
    ['TMPDIR only', { TMPDIR: dir }],
    ['all three', { TMPDIR: dir, TEMP: dir, TMP: dir }],
  ]) {
    const child = spawnSync(process.execPath,
      ['-e', "console.log(require('node:os').tmpdir())"],
      { env: { ...process.env, ...extra }, encoding: 'utf8' });
    if (child.error || child.status !== 0) throw child.error || new Error(child.stderr);
    console.log(label, 'requested:', dir, 'selected:', child.stdout.trim());
  }
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
```

## Cause

Node documents platform-specific selection in `os.tmpdir()`: on Windows it checks `TEMP` and `TMP`, while on non-Windows systems it checks `TMPDIR` among other variables. Different applications can implement their own selection rules; setting a POSIX variable does not guarantee they honor it on Windows.

## Workaround

When redirecting a child process's scratch space, create the destination and set `TMPDIR`, `TEMP`, and `TMP` in that child's environment. Check each relevant runtime's behavior, and preserve the original system temp path separately when another service depends on it. Temp isolation does not also isolate home or known-folder lookup.

## Verification note

The source records the environment change and its author's rationale; no Windows execution of the standalone probe was performed for this case. The behavior described for Node follows the linked API documentation.

## Sources

- [goat-si/goat@689e60903b](https://github.com/goat-si/goat/commit/689e60903b7260f6f4c810915562d78ab14e3ef8)
- [goat-si/goat: packages/provider-core/src/server/mcpSession.ts](https://github.com/goat-si/goat/blob/689e60903b7260f6f4c810915562d78ab14e3ef8/packages/provider-core/src/server/mcpSession.ts#L198-L218)
- [nodejs.org/api/os.html#ostmpdir](https://nodejs.org/api/os.html#ostmpdir)
