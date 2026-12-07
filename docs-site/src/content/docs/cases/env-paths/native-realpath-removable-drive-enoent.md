---
title: "Native realpath can report a readable removable drive file as missing"
description: "OBSERVED: a GOAT test comment reports that Windows native realpath returns ENOENT on some removable drives, including an exFAT USB drive, while Node can stat, open and resolve the file with JavaScript realpath. The test…"
fp: {"id":"native-realpath-removable-drive-enoent","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-native-realpath-removable-enoent","label":"native realpath removable enoent"}],"fixes":[{"id":"workaround-realpath-js-fallback","label":"realpath js fallback"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4","label":"goat-si/goat@916b5ccc1b"},{"url":"https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/AssetAccess.realpath.test.ts#L10-L42","label":"goat-si/goat: apps/server/src/assets/AssetAccess.realpath.test.ts"},{"url":"https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/resolveCanonicalFile.ts#L8-L21","label":"goat-si/goat: apps/server/src/assets/resolveCanonicalFile.ts"},{"url":"https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/MediaFile.ts#L44-L50","label":"goat-si/goat: apps/server/src/assets/MediaFile.ts"}],"summary":"OBSERVED: a GOAT test comment reports that Windows native realpath returns ENOENT on some removable drives, including an exFAT USB drive, while Node can stat, open and resolve the file with JavaScript realpath. The test…","fixAnchor":"workaround","src":"cases/windows/env-paths/native-realpath-removable-drive-enoent.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@916b5ccc1b](https://github.com/goat-si/goat/commit/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4)
- [goat-si/goat: apps/server/src/assets/AssetAccess.realpath.test.ts](https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/AssetAccess.realpath.test.ts#L10-L42)
- [goat-si/goat: apps/server/src/assets/resolveCanonicalFile.ts](https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/resolveCanonicalFile.ts#L8-L21)
- [goat-si/goat: apps/server/src/assets/MediaFile.ts](https://github.com/goat-si/goat/blob/916b5ccc1b2b6d4ecd991ab1573172bab8fb1cc4/apps/server/src/assets/MediaFile.ts#L44-L50)
