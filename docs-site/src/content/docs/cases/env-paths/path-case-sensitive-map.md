---
title: "the filesystem says two paths are the same file and your config map says they are two keys, so a trusted project reads as untrusted"
description: "env-paths landmine — silent (windows · macos)"
sidebar:
  label: "PATH case sensitive map"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-context">ci</span><span class="badge badge-meta">third-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#case-insensitive-filesystem">case-insensitive-filesystem</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 · first-party probe 2026-12-07</span></div><div class="row"><span class="k">Affects</span><span class="v">windows, node, bun</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">case insensitive filesystem</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">canonical path key</span></span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/actions/runs/33945431119>
- <https://github.com/lidge-jun/opencodex/pull/3629>
- <https://github.com/lidge-jun/fuck-powershell/issues/43>
- <https://github.com/openai/codex/issues/40002>
- <https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity>
- <https://github.com/lidge-jun/opencodex/commit/4dfc2d69bc488b28c8f79dd15a9cb40a8e4b4822>
- <https://github.com/lidge-jun/opencodex/commit/525274485777a10da5ad73ff58239d1d704bf1e2>
- <https://github.com/lidge-jun/opencodex/blob/525274485777a10da5ad73ff58239d1d704bf1e2/src/codex/log-guard/path-safety.ts#L43-L87>
- <https://github.com/lidge-ai/ima2-gen/commit/6e1ba16fad82691652f43ed8420ee08c9bc173bd>
- <https://github.com/lidge-ai/ima2-gen/commit/9f3a54947c50d6ebcdde3fa14b0096534ffaed6d>
- <https://github.com/goat-si/goat/commit/f8951d2d24b8071229d9b6812b671e681cbbd1b0>
- <https://github.com/lidge-ai/ima2-gen/commit/0f5d03747546f152d6a91d62119cecddd424a66a>
