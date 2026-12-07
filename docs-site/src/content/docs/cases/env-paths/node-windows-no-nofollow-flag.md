---
title: "Node on Windows omits the no-follow open flag, so a bitmask can silently follow a symlink"
description: "OBSERVED: the GOAT fix says Windows has neither ONOFOLLOW nor ONONBLOCK in Node's constants and that OR-ing the undefined values into the mask does nothing. Its guarded reader adds a symlink check. The commit records no…"
fp: {"id":"node-windows-no-nofollow-flag","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-node-windows-missing-nofollow","label":"node windows missing nofollow"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/781f41ef1f6b5054e75f77237df9eba3b7f61cc9","label":"goat-si/goat@781f41ef1f"},{"url":"https://github.com/goat-si/goat/blob/781f41ef1f6b5054e75f77237df9eba3b7f61cc9/apps/server/src/environmentTheme.ts#L91-L121","label":"goat-si/goat: apps/server/src/environmentTheme.ts"}],"summary":"OBSERVED: the GOAT fix says Windows has neither ONOFOLLOW nor ONONBLOCK in Node's constants and that OR-ing the undefined values into the mask does nothing. Its guarded reader adds a symlink check. The commit records no…","fixAnchor":"workaround","src":"cases/windows/env-paths/node-windows-no-nofollow-flag.md","related":[]}
---

## Symptom

OBSERVED: the GOAT fix says Windows has neither `O_NOFOLLOW` nor `O_NONBLOCK` in Node's constants and that OR-ing the undefined values into the mask does nothing. Its guarded reader adds a symlink check. The commit records no captured exploit or Windows run.

INFERRED: a caller relying on that mask to reject a final-component symbolic link can instead read the link's target without an error.

## Repro

On Windows with Node, in a disposable directory, run the script below. Creating a file symlink may require Developer Mode or the appropriate privilege; if creation fails, the open behavior has not been tested.

```js
const fs = require('node:fs');
fs.writeFileSync('target.txt', 'target contents');
fs.symlinkSync('target.txt', 'link.txt', 'file');
console.log('O_NOFOLLOW:', fs.constants.O_NOFOLLOW);
const fd = fs.openSync('link.txt', fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
try { console.log(fs.readFileSync(fd, 'utf8')); } finally { fs.closeSync(fd); }
```

The source predicts an undefined constant and a successful read of the target on Windows; on a system that supports `O_NOFOLLOW`, opening the link with that flag should fail. This standalone sketch is unverified here.

## Cause

JavaScript bitwise operations coerce `undefined` to zero, so including a missing constant in a numeric open mask does not request a no-follow operation. The source also says `O_NONBLOCK` is absent; it addresses a different property and cannot supply no-follow protection. The source's descriptor checks ensure the opened object is a small regular file, but do not prove that the path was never swapped to a symlink.

## Workaround

Detect flag availability explicitly. When it is missing, GOAT checks the final path with `lstat` before opening and validates the opened descriptor; the commit explicitly acknowledges the swap window between those operations. Treat this as a best-effort check, not an atomic security boundary. If untrusted parties can change the path, use a platform-specific handle-based design that refuses reparse-point traversal under the required threat model, or fail closed when that guarantee cannot be provided.

## Verification note

No Windows reproduction was run in this round. The flag behavior is stated by the cited patch; the standalone script and its expected result remain to be checked on Windows.

## Sources

- [goat-si/goat@781f41ef1f](https://github.com/goat-si/goat/commit/781f41ef1f6b5054e75f77237df9eba3b7f61cc9)
- [goat-si/goat: apps/server/src/environmentTheme.ts](https://github.com/goat-si/goat/blob/781f41ef1f6b5054e75f77237df9eba3b7f61cc9/apps/server/src/environmentTheme.ts#L91-L121)
