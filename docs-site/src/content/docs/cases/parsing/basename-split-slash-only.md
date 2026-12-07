---
title: "your allowlist matches on a basename computed with split slash, so every Windows client silently bypasses it"
description: "A filter works. You tested it, the tests pass, and it does nothing for a subset of your users — the ones on Windows. Blocklists do not block, allowlists do not allow, caches never hit, and routing sends things to the…"
fp: {"id":"basename-split-slash-only","category":"parsing","os":["windows","macos","linux"],"versions":"both","applies":{},"appliesSummary":"windows · macos · linux","verifiedOn":["macos 26.6.2 · first-party probe 2026-12-07","linux not-observed · Node.js documents POSIX basename behavior"],"failure":"silent","context":["agent","script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-win32-path-normalization","label":"win32 path normalization"}],"fixes":[{"id":"workaround-normalize-separators-first","label":"normalize separators first"}],"unsafe":[],"refs":[{"url":"https://nodejs.org/api/path.html#windows-vs-posix","label":"nodejs.org/api/path.html#windows-vs-posix"},{"url":"https://github.com/lidge-jun/fuck-powershell/issues/31","label":"lidge-jun/fuck-powershell#31"},{"url":"https://github.com/lidge-jun/opencodex/commit/fe1a5ea2cc552f4f46ddfc515d03ea5ac0ab1b3a","label":"lidge-jun/opencodex@fe1a5ea2cc"},{"url":"https://github.com/goat-si/goat/pull/4169","label":"goat-si/goat#4169"},{"url":"https://github.com/goat-si/goat/blob/19ae7be1ba644a2cbaf295a4243268a942a20d3e/apps/web/src/threads/threadProject.ts#L12-L13","label":"goat-si/goat: apps/web/src/threads/threadProject.ts"},{"url":"https://github.com/goat-si/goat/blob/19ae7be1ba644a2cbaf295a4243268a942a20d3e/apps/web/src/settings/ArchivedThreadsPage.tsx#L42","label":"goat-si/goat: apps/web/src/settings/ArchivedThreadsPage.tsx"}],"summary":"A filter works. You tested it, the tests pass, and it does nothing for a subset of your users — the ones on Windows. Blocklists do not block, allowlists do not allow, caches never hit, and routing sends things to the…","fixAnchor":"workaround","src":"cases/cross-platform/parsing/basename-split-slash-only.md","related":[{"id":"windows-rooted-path-current-drive","category":"env-paths","title":"A rooted Windows path can still depend on the current drive","os":["windows"]},{"id":"windows-dotdot-reparse-lexical","category":"env-paths","title":"A Windows link target containing dot dot can resolve differently from POSIX","os":["windows"]},{"id":"canonicalize-verbatim-path","category":"env-paths","title":"Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path","os":["windows"]},{"id":"test-path-trailing-whitespace","category":"env-paths","title":"Test-Path says True for a path with trailing whitespace that Node cannot open","os":["windows"]},{"id":"esm-is-main-file-url","category":"env-paths","title":"the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing","os":["windows","macos"]}]}
---

## Symptom

A filter works. You tested it, the tests pass, and it does nothing for a subset
of your users — the ones on Windows. Blocklists do not block, allowlists do not
allow, caches never hit, and routing sends things to the wrong place.

There is no error, because a basename computation cannot fail. It just returns
the wrong string, and the comparison that follows honestly reports no match.

The version that cost real money: a server elided oversized skill bundles by
matching the directory basename against a blocklist. Windows clients sent
`C:\Users\me\.claude\skills\claude-api`, the basename came out as the whole
path, nothing matched, and 790,000-character bundles went to a metered model.

## Repro

```js
const dir = "C:\\Users\\me\\.claude\\skills\\claude-api";

dir.split("/").filter(Boolean).pop();
// "C:\Users\me\.claude\skills\claude-api"   <- the entire path

blocked.includes(that);   // false, forever
```

The POSIX input works, which is why this ships:

```js
"/home/me/.claude/skills/claude-api".split("/").pop();   // "claude-api"
```

## Cause

`split("/")` on a backslash-separated path finds no separators, so it returns a
one-element array and `.pop()` hands back the input unchanged. Every subsequent
string operation is then comparing a full path against a bare name.

This is specifically a hazard for paths that arrive as DATA rather than being
built locally: a request body, a config value, a manifest entry, a log line. Code
that builds paths with `path.join` gets the host's separator and stays consistent
with itself; code that receives a path from a client gets the CLIENT's separator,
and on a POSIX server that is the one separator your local tests never produce.

`path.basename` does not save you here either. The POSIX build of it — which is
what `node:path` gives you on a Linux server — treats backslash as an ordinary
filename character, so it returns the same wrong answer as the manual split.

Three variants to expect in the same input: backslash (`C:\a\b`), mixed
(`C:/a\b`), and UNC (`\\\\server\\share\\b`).

## Workaround

Normalize separators before you split, at the point the untrusted path enters:

```js
const base = dir.replace(/\\/g, "/").split("/").filter(Boolean).pop()?.toLowerCase() ?? "";
```

If both separators are possible and you want the platform-correct answer, use
`path.win32.basename` explicitly for client-supplied Windows paths rather than
the ambient `path.basename`, whose behavior depends on where your server happens
to run.

And when a security or cost decision depends on the result, add a test with a
backslash path. This class of bug is invisible to every fixture written by
someone on a Mac.

---

`zip-entry-drive-letter-escapes` is the same blindness pointed at absoluteness
rather than at the basename: POSIX path logic applied to a Windows path that a
Windows API will happily honor.

## GOAT 2 occurrence (2026-12-07)

The same split in a UI. GOAT 2's web app labelled a thread that has no project by
the last segment of the host's working folder, computed with `cwd.split("/")`. On a
Windows host the thread header and Settings › Archived threads therefore showed the
whole path (`C:\Users\super\Developer\repo`) instead of `repo`. The browser runs on
any OS while the path comes from the host, so `node:path` on the client would not
help either. PR #4169 (merged as `19ae7be1ba`) splits on `/[\\/]/`. Its two new
Windows-path tests failed with the old lines and passed with the fix (vitest, 13 → 15
passing).

## Cross-platform verification

OBSERVED on macOS 26.6.2: `node -e 'const p = require("node:path"); const s = "C:\\Users\\me\\.claude\\skills\\claude-api"; console.log(JSON.stringify({split:s.split("/").pop(),basename:p.basename(s),win32:p.win32.basename(s)}))'` printed `{"split":"C:\\Users\\me\\.claude\\skills\\claude-api","basename":"C:\\Users\\me\\.claude\\skills\\claude-api","win32":"claude-api"}`. INFERRED on Linux: Node.js documents the same POSIX basename behavior; the Windows-style path is input data.

## Sources

- [nodejs.org/api/path.html#windows-vs-posix](https://nodejs.org/api/path.html#windows-vs-posix)
- [lidge-jun/fuck-powershell#31](https://github.com/lidge-jun/fuck-powershell/issues/31)
- [lidge-jun/opencodex@fe1a5ea2cc](https://github.com/lidge-jun/opencodex/commit/fe1a5ea2cc552f4f46ddfc515d03ea5ac0ab1b3a)
- [goat-si/goat#4169](https://github.com/goat-si/goat/pull/4169)
- [goat-si/goat: apps/web/src/threads/threadProject.ts](https://github.com/goat-si/goat/blob/19ae7be1ba644a2cbaf295a4243268a942a20d3e/apps/web/src/threads/threadProject.ts#L12-L13)
- [goat-si/goat: apps/web/src/settings/ArchivedThreadsPage.tsx](https://github.com/goat-si/goat/blob/19ae7be1ba644a2cbaf295a4243268a942a20d3e/apps/web/src/settings/ArchivedThreadsPage.tsx#L42)
