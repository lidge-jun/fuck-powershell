---
title: "node:path delimiter follows the HOST, so win32 PATH logic resolves nothing when tested from Linux"
description: "OBSERVED: On macOS 26.6.2 arm64 with Node v26.14.0, node -e 'const p=require(\"node:path\"); console.log(JSON.stringify({host:p.delimiter,windows:p.win32.delimiter,split:\"C:\\\\a;C:\\\\b\".split(p.delimiter)}))' produced…"
fp: {"id":"node-path-host-delimiter","category":"env-paths","os":["windows","macos","linux"],"versions":"both","applies":{},"appliesSummary":"windows · macos · linux","verifiedOn":["macos 26.6.2 arm64 · first-party probe 2026-12-07","linux version-unrecorded · lidge-jun/codexclaw@5c03acb"],"failure":"silent","context":["ci","script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-path-delimiter","label":"path delimiter"},{"id":"mechanism-host-path-separator","label":"host path separator"}],"fixes":[{"id":"workaround-path-win32-delimiter","label":"path win32 delimiter"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/codexclaw/commit/5c03acb","label":"lidge-jun/codexclaw@5c03acb"},{"url":"https://github.com/lidge-jun/fuck-powershell/issues/5","label":"lidge-jun/fuck-powershell#5"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/80b3d4ab039b9fc9e6d7029734c7cdd573e335e8","label":"lidge-jun/cli-jaw@80b3d4ab03"},{"url":"https://github.com/lidge-jun/opencodex/pull/5634","label":"lidge-jun/opencodex#5634"},{"url":"https://github.com/lidge-jun/opencodex/commit/8f499a45f70c0da351935e4d1169ef7b2fe3aa72","label":"lidge-jun/opencodex@8f499a45f7"},{"url":"https://github.com/goat-si/goat/commit/d26917c34dc175c4afa29337ebd419fabc5e4434","label":"goat-si/goat@d26917c34d"},{"url":"https://github.com/goat-si/goat/blob/d26917c34dc175c4afa29337ebd419fabc5e4434/scripts/lib/changed-tests.ts#L56-L78","label":"goat-si/goat: scripts/lib/changed-tests.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/5ea63751d8adb37f06cf0fa6b8fb89f2d3c1bdb0","label":"lidge-jun/opencodex@5ea63751d8"},{"url":"https://github.com/lidge-jun/opencodex/blob/5ea63751d8adb37f06cf0fa6b8fb89f2d3c1bdb0/src/chatgpt/app-server-shim/launcher.ts#L29-L37","label":"lidge-jun/opencodex: src/chatgpt/app-server-shim/launcher.ts"}],"summary":"OBSERVED: On macOS 26.6.2 arm64 with Node v26.14.0, node -e 'const p=require(\"node:path\"); console.log(JSON.stringify({host:p.delimiter,windows:p.win32.delimiter,split:\"C:\\\\a;C:\\\\b\".split(p.delimiter)}))' produced…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/node-path-host-delimiter.md","related":[{"id":"path-colon-not-delimiter","category":"env-paths","title":"Joining PATH with ':' silently no-ops on Windows","os":["windows"]}]}
---

## Symptom

OBSERVED: On macOS 26.6.2 arm64 with Node v26.14.0, `node -e 'const p=require("node:path"); console.log(JSON.stringify({host:p.delimiter,windows:p.win32.delimiter,split:"C:\\a;C:\\b".split(p.delimiter)}))'` produced `{"host":":","windows":";","split":["C","\\a;C","\\b"]}`. The host delimiter also splits the drive colons. The Linux/WSL occurrence is reported in the real-world hit below.

Windows PATH-resolution code is correct on Windows and silently resolves
**nothing** when the same function is exercised from Linux — a unit test, a CI
matrix, a cross-platform test that passes `platform: "win32"` as a parameter.

Nothing throws. The walk just finds no candidates, and the caller falls through
to whatever its "not found" branch does. On Windows the test passes, so the bug
ships in the direction nobody looks.

## Repro

```js
import { delimiter } from "node:path";

// A Windows PATH, being parsed by win32-only resolution logic
const winPath = "C:\\a;C:\\b;C:\\c";
winPath.split(delimiter);
// on Windows: ["C:\\a", "C:\\b", "C:\\c"]
// on Linux:   ["C:\\a;C:\\b;C:\\c"]   <- one bogus entry, no error
```

## Cause

`node:path`'s `delimiter` (and `sep`) follow the **host**, not the data. A
Windows PATH is always `;`-separated regardless of where the string is being
parsed. The moment you make platform a *parameter* — which is exactly what you do
to make win32 logic testable from CI — the host-derived constant stops matching
the input.

`path.win32.delimiter` exists and is the honest fix, but the bare import is what
editors autocomplete and what reads as "correct, cross-platform" in review.

GOAT's changed-test selector handles Git repository-relative paths as POSIX-style strings. Its source comment notes that Node's host-default `join` emits backslashes on Windows; the fix uses `path.posix.dirname`, `basename`, and `join` for those strings, while retaining host `path.join` for filesystem access under the checkout root. This is the same host-versus-data mismatch as the WSL fixture above. The commit describes the intended cross-platform behavior; it does not record a failing Windows run.

OpenCodex also built macOS bundle candidates with host `path.join`; the commit reports that Windows CI produced backslash paths and failed. It changed the candidate construction to `path.posix.join`, another instance of the host-versus-destination path separator mismatch.

## Workaround

- Split a Windows PATH on a literal `";"`, or use `path.win32.delimiter`
  explicitly. Same for `path.win32.sep` / `path.posix.sep`.
- Treat any host-derived constant inside platform-parameterized code as a bug:
  if `platform` is an argument, `delimiter`, `sep`, `homedir()` and
  `process.platform` must not appear in the same function.
- Assert the split in a test that runs on Linux, not just on Windows.

## Why it belongs here

This is the mirror image of most cases in this archive: not a POSIX assumption
exploding on Windows, but **Windows-handling code quietly failing everywhere
else**. It is the failure mode you get *after* you do the right thing and make
your win32 path logic testable off-Windows.

## Real-world hit

Shipped in three byte-identical copies of a shared helper in
lidge-jun/codexclaw and only surfaced when a win32-only resolver was exercised
from a WSL/Linux test lane.
Fix: https://github.com/lidge-jun/codexclaw/commit/5c03acb

OpenCodex's `tests/service/service-wsl-home-ownership.test.ts` hit the same
host-versus-data mismatch on 2026-09-23 from `windows-latest`: the fixture
simulated Linux/WSL but built fake `/mnt/c/Users/...` paths with host `path.join`,
so its backslashes never matched the POSIX paths produced by WSL discovery.
Discovery fell back to the Linux home and three assertions flipped. The fix uses
`path.posix` for paths belonging to the simulated platform (PR #5634).

The WSL occurrence is caused by `mechanism-host-path-separator`: unlike the
PATH-list issue above, the mismatched value here is each path's slash direction.

## Sources

- [lidge-jun/codexclaw@5c03acb](https://github.com/lidge-jun/codexclaw/commit/5c03acb)
- [lidge-jun/fuck-powershell#5](https://github.com/lidge-jun/fuck-powershell/issues/5)
- [lidge-jun/cli-jaw@80b3d4ab03](https://github.com/lidge-jun/cli-jaw/commit/80b3d4ab039b9fc9e6d7029734c7cdd573e335e8)
- [lidge-jun/opencodex#5634](https://github.com/lidge-jun/opencodex/pull/5634)
- [lidge-jun/opencodex@8f499a45f7](https://github.com/lidge-jun/opencodex/commit/8f499a45f70c0da351935e4d1169ef7b2fe3aa72)
- [goat-si/goat@d26917c34d](https://github.com/goat-si/goat/commit/d26917c34dc175c4afa29337ebd419fabc5e4434)
- [goat-si/goat: scripts/lib/changed-tests.ts](https://github.com/goat-si/goat/blob/d26917c34dc175c4afa29337ebd419fabc5e4434/scripts/lib/changed-tests.ts#L56-L78)
- [lidge-jun/opencodex@5ea63751d8](https://github.com/lidge-jun/opencodex/commit/5ea63751d8adb37f06cf0fa6b8fb89f2d3c1bdb0)
- [lidge-jun/opencodex: src/chatgpt/app-server-shim/launcher.ts](https://github.com/lidge-jun/opencodex/blob/5ea63751d8adb37f06cf0fa6b8fb89f2d3c1bdb0/src/chatgpt/app-server-shim/launcher.ts#L29-L37)
