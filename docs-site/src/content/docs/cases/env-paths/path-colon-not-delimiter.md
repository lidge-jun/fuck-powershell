---
title: "Joining PATH with ':' silently no-ops on Windows"
description: "A test or script prepends a directory to PATH with a colon: PATH = binDir + \":\" + oldPath. On Windows the tool in binDir is never found — no error, the entry just does not participate in resolution."
fp: {"id":"path-colon-not-delimiter","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-path-delimiter","label":"path delimiter"}],"fixes":[{"id":"workaround-path-win32-delimiter","label":"path win32 delimiter"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/codexclaw/commit/23e2fee29e735a06246846aa2a26605a0022514b","label":"lidge-jun/codexclaw@23e2fee29e"}],"summary":"A test or script prepends a directory to PATH with a colon: PATH = binDir + \":\" + oldPath. On Windows the tool in binDir is never found — no error, the entry just does not participate in resolution.","fixAnchor":"workaround","src":"cases/windows/env-paths/path-colon-not-delimiter.md","related":[{"id":"node-path-host-delimiter","category":"env-paths","title":"node:path delimiter follows the HOST, so win32 PATH logic resolves nothing when tested from Linux","os":["windows","macos","linux"]}]}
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

## Sources

- [lidge-jun/codexclaw@23e2fee29e](https://github.com/lidge-jun/codexclaw/commit/23e2fee29e735a06246846aa2a26605a0022514b)
