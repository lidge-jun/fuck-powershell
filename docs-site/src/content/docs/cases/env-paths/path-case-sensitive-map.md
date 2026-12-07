---
title: "the filesystem says two paths are the same file and your config map says they are two keys, so a trusted project reads as untrusted"
description: "OBSERVED: On macOS 26.6.2, a case-insensitive temporary volume resolves differently cased names to the same file while a string map misses. First-party probe 2026-12-07: python3 -c 'import tempfile,pathlib;…"
fp: {"id":"path-case-sensitive-map","category":"env-paths","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 · first-party probe 2026-12-07"],"failure":"silent","context":["script","agent","ci"],"source":"third-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-case-insensitive-filesystem","label":"case insensitive filesystem"}],"fixes":[{"id":"workaround-canonical-path-key","label":"canonical path key"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33945431119","label":"github.com/lidge-jun/opencodex/actions/runs/33945431119"},{"url":"https://github.com/lidge-jun/opencodex/pull/3629","label":"lidge-jun/opencodex#3629"},{"url":"https://github.com/lidge-jun/fuck-powershell/issues/43","label":"lidge-jun/fuck-powershell#43"},{"url":"https://github.com/openai/codex/issues/40002","label":"openai/codex#40002"},{"url":"https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity","label":"learn.microsoft.com/en-us/windows/wsl/case-sensitivity"},{"url":"https://github.com/lidge-jun/opencodex/commit/4dfc2d69bc488b28c8f79dd15a9cb40a8e4b4822","label":"lidge-jun/opencodex@4dfc2d69bc"},{"url":"https://github.com/lidge-jun/opencodex/commit/525274485777a10da5ad73ff58239d1d704bf1e2","label":"lidge-jun/opencodex@5252744857"},{"url":"https://github.com/lidge-jun/opencodex/blob/525274485777a10da5ad73ff58239d1d704bf1e2/src/codex/log-guard/path-safety.ts#L43-L87","label":"lidge-jun/opencodex: src/codex/log-guard/path-safety.ts"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/6e1ba16fad82691652f43ed8420ee08c9bc173bd","label":"lidge-ai/ima2-gen@6e1ba16fad"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/9f3a54947c50d6ebcdde3fa14b0096534ffaed6d","label":"lidge-ai/ima2-gen@9f3a54947c"},{"url":"https://github.com/goat-si/goat/commit/f8951d2d24b8071229d9b6812b671e681cbbd1b0","label":"goat-si/goat@f8951d2d24"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/0f5d03747546f152d6a91d62119cecddd424a66a","label":"lidge-ai/ima2-gen@0f5d037475"}],"summary":"OBSERVED: On macOS 26.6.2, a case-insensitive temporary volume resolves differently cased names to the same file while a string map misses. First-party probe 2026-12-07: python3 -c 'import tempfile,pathlib;…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/path-case-sensitive-map.md","related":[]}
---

## Symptom

OBSERVED: On macOS 26.6.2, a case-insensitive temporary volume resolves differently cased names to the same file while a string map misses. First-party probe 2026-12-07: `python3 -c 'import tempfile,pathlib; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); (p/"Example").write_text("x"); print("same_file:", (p/"Example").samefile(p/"example")); print("map_hit:", {str(p/"Example"):1}.get(str(p/"example"), False))'` produced `same_file: True` and `map_hit: False`; case-sensitive volumes need not behave this way.


A lookup keyed by a path misses, for a path that unambiguously exists and that
every other part of the system resolves fine:

```
Can't verify project trust for C:\Users\me\Codex-Orchestrator
```

The entry is right there in the config:

```toml
[projects.'c:\users\me\codex-orchestrator']
trust_level = "trusted"
```

Adding a SECOND entry with the exact casing the caller used fixes it immediately,
and both entries coexist happily — which is the tell that this is a key
comparison rather than a filesystem problem.

Caches miss, allowlists do not match, dedupe stores the same path twice, and a
"have I seen this before" check answers no forever.

## Repro

```js
const seen = new Map();
seen.set("c:\\users\\me\\project", true);
seen.has("C:\\Users\\me\\Project");   // false

const { realpathSync } = require("node:fs");
realpathSync("c:\\users\\me\\project") ===
realpathSync("C:\\Users\\me\\Project");   // true — one directory
```

The two spellings name one directory and are two distinct strings. On Linux they
would name two different directories, so the string comparison would be right.

Do not reach for `stat().ino` to prove identity here: on Windows the inode is
frequently reported as 0, so comparing it proves nothing at all.

## Cause

NTFS is case-INSENSITIVE and case-PRESERVING: it stores the casing you used and
ignores casing when matching. So the filesystem happily treats `c:\users\...` and
`C:\Users\...` as one object, while every ordinary string container — a `Map`, a
JSON object, a TOML table, a `Set`, a SQL unique index — treats them as two.

Where the differing casing comes from is the part you cannot control:

- a user hand-editing a config in lowercase
- `%USERPROFILE%` versus a literal `C:\Users\...` from a different component
- a short 8.3 name in `%TEMP%` for some accounts
- a drive letter that arrives lowercase from one API and uppercase from another
- a remote or mobile client sending the path it was shown

So the collision appears when TWO components meet, which is why it survives every
single-component test.

Lowercasing everything is the obvious fix and is wrong on its own: the same code
usually runs on Linux, where lowercasing makes two genuinely different files
collide. The correct key depends on the platform, which means it has to be
computed rather than assumed.

OpenCodex's Log Guard encountered the same 8.3 spelling mismatch in a security check: its commit reports 22 Windows CI failures with `unsafe_path` when a short temporary-directory spelling expanded to the long spelling. Its first fix compared two resolved paths, which its later code says also accepted a symlink; the corrected code separately checks path components for links. Canonical identity alone does not establish that a path contains no link, and a separate link check is not by itself an atomic defense against concurrent path changes. Two ima2-gen tests also use consistent resolution or retain a native-expanded temporary root to account for differing spellings.

## Workaround

Canonicalize before using a path as a key, and make the canonicalization
platform-aware:

```js
const { resolve, sep, posix } = require("node:path");

function pathKey(p) {
  const abs = resolve(p).split(sep).join(posix.sep);
  return process.platform === "win32" ? abs.toLowerCase() : abs;
}
```

Normalize the separators too, or `C:/x` and `C:\x` become the next pair of keys
that should have matched.

Lowercasing is a default, not a guarantee. A Windows directory can be made
case-sensitive (`fsutil file setCaseSensitiveInfo`, WSL-created folders), and inside
one, `PROJECT` and `project` are different entries. For a cache key the folded key
is fine; for a trust or allowlist decision, compare the real path the filesystem
returns, or check case sensitivity first. See
`windows-case-sensitive-directory-lowercase`.

When the key is persisted — a config file, a database, a lock file — canonicalize
on WRITE as well as on read, and migrate existing entries. A store that already
holds both spellings will keep answering inconsistently no matter how correct the
read path becomes.

For an identity check on existing paths, use filesystem resolution on both sides.
With Bun's Windows compatibility APIs, prefer `realpathSync.native`: ordinary
`realpathSync` and its native variant need not expand short names identically.
If the final file may not exist, resolve its existing parent directory and append
the expected literal filename; do not turn an absent-file case into an ENOENT test.

## First-party Bun occurrence: test fixture versus effective home

OpenCodex Windows run33945431119 failed the native Codex status-path assertion:
the fixture expected a temporary root under RUNNER~1, while the API returned the
same uniquely named fixture under runneradmin. The fixture used ordinary
realpathSync; the effective-home resolver used realpathSync.native. Lowercasing
cannot reconcile those two spellings.

PR #3629 canonicalizes the fixture's existing root with the native operation and
keeps the exact status-path assertion. An additional test switches from one real
home to a directory alias of a distinct second home while both config files are
absent. Returning the unresolved alias makes that test fail. No suffix-only or
casefolded assertion is substituted. Full Windows verification is tracked in
the PR; the historical trust-map report above is not being relabeled as a new repro.

---

`env-path-vs-PATH-casing` is the environment-variable version — `Path` versus
`PATH` as a variable NAME. This is the filesystem version, and the trap is
sharper: there the two names refer to one variable by design, here two strings
refer to one file while your data structure insists they are two.

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/33945431119](https://github.com/lidge-jun/opencodex/actions/runs/33945431119)
- [lidge-jun/opencodex#3629](https://github.com/lidge-jun/opencodex/pull/3629)
- [lidge-jun/fuck-powershell#43](https://github.com/lidge-jun/fuck-powershell/issues/43)
- [openai/codex#40002](https://github.com/openai/codex/issues/40002)
- [learn.microsoft.com/en-us/windows/wsl/case-sensitivity](https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity)
- [lidge-jun/opencodex@4dfc2d69bc](https://github.com/lidge-jun/opencodex/commit/4dfc2d69bc488b28c8f79dd15a9cb40a8e4b4822)
- [lidge-jun/opencodex@5252744857](https://github.com/lidge-jun/opencodex/commit/525274485777a10da5ad73ff58239d1d704bf1e2)
- [lidge-jun/opencodex: src/codex/log-guard/path-safety.ts](https://github.com/lidge-jun/opencodex/blob/525274485777a10da5ad73ff58239d1d704bf1e2/src/codex/log-guard/path-safety.ts#L43-L87)
- [lidge-ai/ima2-gen@6e1ba16fad](https://github.com/lidge-ai/ima2-gen/commit/6e1ba16fad82691652f43ed8420ee08c9bc173bd)
- [lidge-ai/ima2-gen@9f3a54947c](https://github.com/lidge-ai/ima2-gen/commit/9f3a54947c50d6ebcdde3fa14b0096534ffaed6d)
- [goat-si/goat@f8951d2d24](https://github.com/goat-si/goat/commit/f8951d2d24b8071229d9b6812b671e681cbbd1b0)
- [lidge-ai/ima2-gen@0f5d037475](https://github.com/lidge-ai/ima2-gen/commit/0f5d03747546f152d6a91d62119cecddd424a66a)
