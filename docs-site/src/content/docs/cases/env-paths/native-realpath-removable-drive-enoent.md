---
title: "Native realpath can report a readable removable drive file as missing"
description: "env-paths landmine — misleading-error (both)"
sidebar:
  label: "native realpath removable drive ENOENT"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#native-realpath-removable-enoent">native-realpath-removable-enoent</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">native realpath removable enoent</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">realpath js fallback</span></span></div></div>

## Symptom

OBSERVED: a GOAT test comment reports that Windows native realpath returns `ENOENT` on some removable drives, including an exFAT USB drive, while Node can stat, open and resolve the file with JavaScript realpath. The test simulates a NotFound error; it does not exercise a physical drive. A resolver that treats this failure as proof of absence can reject a readable file.

## Repro

On Windows with Node.js, choose an existing readable test file on an affected removable drive. Run `node compare.js E:\path\to\file.txt` with that file's path as the argument. An exFAT drive alone is not known to be sufficient; this depends on the affected environment.

```js
// compare.js
const fs = require('node:fs');
const p = process.argv[2];
if (!p) throw new Error('Pass a path to an existing readable file');
for (const [name, fn] of [
  ['stat', () => fs.statSync(p).isFile()],
  ['read', () => fs.readFileSync(p).length],
  ['native realpath', () => fs.realpathSync.native(p)],
  ['JS realpath', () => fs.realpathSync(p)],
]) {
  try { console.log(name, fn()); }
  catch (e) { console.log(name, e.code, e.message); }
}
```

The reported pattern is `ENOENT` from native realpath with the other operations succeeding. This sketch has not been run here.

## Cause

The source reports a difference between two resolution paths for some Windows removable volumes. INFERRED: a native-resolution failure need not prove that the file cannot be read. The source does not establish the underlying filesystem or operating-system cause, affected Node versions, or how widespread this is.

## Workaround

For a native NotFound result, attempt Node's non-native `fs.realpath` and treat its failure as failure, not as permission to use an unresolved path. GOAT resolves the file using that fallback, checks its type, and checks whether the canonical result is an internal path. Retain all containment and authorization checks on the resolved result; do not assume the two realpath variants produce identical path strings in every environment.

## Verification note

The cited test injects the NotFound condition and verifies the application fallback; it does not demonstrate a physical exFAT drive failure. No Windows reproduction was run in this drafting lane. PowerShell version is not established as relevant.

## Refs

- <https://github.com/goat-si/goat/commit/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4>
- <https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/AssetAccess.realpath.test.ts#L10-L42>
- <https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/resolveCanonicalFile.ts#L8-L21>
- <https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/MediaFile.ts#L44-L50>
