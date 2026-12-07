---
title: "Joining PATH with ':' silently no-ops on Windows"
description: "A test or script prepends a directory to PATH with a colon: PATH = binDir + \":\" + oldPath. On Windows the tool in binDir is never found — no error, the entry just does not participate in resolution."
fp: {"id":"path-colon-not-delimiter","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-path-delimiter","label":"path delimiter"}],"fixes":[{"id":"workaround-path-win32-delimiter","label":"path win32 delimiter"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/codexclaw/commit/23e2fee29e735a06246846aa2a26605a0022514b","label":"lidge-jun/codexclaw@23e2fee29e"},{"url":"https://github.com/lidge-jun/opencodex/pull/9408","label":"lidge-jun/opencodex#9408"},{"url":"https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/providers/claude-cli-hardening.test.ts","label":"lidge-jun/opencodex: tests/providers/claude-cli-hardening.test.ts"}],"summary":"A test or script prepends a directory to PATH with a colon: PATH = binDir + \":\" + oldPath. On Windows the tool in binDir is never found — no error, the entry just does not participate in resolution.","fixAnchor":"workaround","src":"cases/windows/env-paths/path-colon-not-delimiter.md","related":[{"id":"node-path-host-delimiter","category":"env-paths","title":"node:path delimiter follows the HOST, so win32 PATH logic resolves nothing when tested from Linux","os":["windows","macos","linux"]}]}
---

## Symptom

A test or script prepends a directory to PATH with a colon:
PATH = binDir + ":" + oldPath. On Windows the tool in binDir is never found —
no error, the entry just does not participate in resolution.

## Repro

```js
process.env.PATH = binDir + ":" + process.env.PATH;   // POSIX habit
// Windows PATH is ;-separated: the whole thing becomes ONE bogus entry
// "C:\\bin:C:\\Windows\\system32;..." — binDir is unfindable.
```

## Cause

Windows separates PATH entries with semicolons; colons appear INSIDE entries as
drive designators (C:). A colon-joined PATH fuses your new directory with the
first original entry into one nonexistent path. The same bug appears in
PowerShell as \$env:Path = "\$bin:\$env:Path".

## Workaround

- Use the platform delimiter: Node path.delimiter (the referenced fix), or
  [IO.Path]::PathSeparator in PowerShell.
- Sibling traps: splitting on ':' shreds C:\\ entries (node-path-host-
  delimiter) and duplicate Path/PATH casings fight each other
  (env-path-vs-PATH-casing).

## Real-world hit: a simulated POSIX PATH built from Windows temp directories

The mirror form appears in tests that simulate Linux on a Windows runner. OpenCodex's
`whichFromPath skips directories that share the candidate name on POSIX` case created two
real temp directories and joined them as `${first}:${second}` for a lookup called with
`platform: "linux"`. On `windows-latest` both directories start with `C:\`, so splitting
the simulated PATH on `:` yields `"C"` and `"\Users\..."` fragments and the lookup
returned nothing (full-matrix CI run 47802784680, windows shard 10/14). A colon-delimited
list can only carry POSIX paths; PR #9408 (merged as `a0a3a59d7c`) skips that case on
`win32`. Fake POSIX paths such as `/tmp/a:/tmp/b` would keep it running everywhere
when the lookup does not need to touch the filesystem.

## Sources

- [lidge-jun/codexclaw@23e2fee29e](https://github.com/lidge-jun/codexclaw/commit/23e2fee29e735a06246846aa2a26605a0022514b)
- [lidge-jun/opencodex#9408](https://github.com/lidge-jun/opencodex/pull/9408)
- [lidge-jun/opencodex: tests/providers/claude-cli-hardening.test.ts](https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/providers/claude-cli-hardening.test.ts)
