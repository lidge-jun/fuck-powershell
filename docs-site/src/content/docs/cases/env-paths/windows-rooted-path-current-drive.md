---
title: "A rooted Windows path can still depend on the current drive"
description: "OBSERVED: the change says \"Windows rooted paths without a drive still depend on the process's current drive\" and rejects them. It records no concrete wrong-file incident."
fp: {"id":"windows-rooted-path-current-drive","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-win32-path-normalization","label":"win32 path normalization"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/07161c5b951ac94e602e9829536ac711b9bcc03a","label":"lidge-jun/opencodex@07161c5b95"},{"url":"https://github.com/lidge-jun/opencodex/blob/07161c5b951ac94e602e9829536ac711b9bcc03a/src/clients/client-path.ts#L24-L39","label":"lidge-jun/opencodex: src/clients/client-path.ts"},{"url":"https://github.com/goat-si/goat/commit/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f","label":"goat-si/goat@4499ef2514"},{"url":"https://github.com/goat-si/goat/blob/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f/crates/goat2-host-ports/src/mcp/workspace_path.rs#L17-L25","label":"goat-si/goat: crates/goat2-host-ports/src/mcp/workspace_path.rs"},{"url":"https://github.com/goat-si/goat/commit/43ea12e077ed6b644bb47871cdb9b40924c73698","label":"goat-si/goat@43ea12e077"},{"url":"https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-host-forge/src/forge/git_actions.rs#L349-L368","label":"goat-si/goat: crates/goat2-host-forge/src/forge/git_actions.rs"},{"url":"https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-engine-acp/src/policy.rs#L600-L619","label":"goat-si/goat: crates/goat2-engine-acp/src/policy.rs"}],"summary":"OBSERVED: the change says \"Windows rooted paths without a drive still depend on the process's current drive\" and rejects them. It records no concrete wrong-file incident.","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-rooted-path-current-drive.md","related":[{"id":"windows-dotdot-reparse-lexical","category":"env-paths","title":"A Windows link target containing dot dot can resolve differently from POSIX","os":["windows"]},{"id":"canonicalize-verbatim-path","category":"env-paths","title":"Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path","os":["windows"]},{"id":"test-path-trailing-whitespace","category":"env-paths","title":"Test-Path says True for a path with trailing whitespace that Node cannot open","os":["windows"]},{"id":"esm-is-main-file-url","category":"env-paths","title":"the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing","os":["windows","macos"]},{"id":"basename-split-slash-only","category":"parsing","title":"your allowlist matches on a basename computed with split slash, so every Windows client silently bypasses it","os":["windows","macos","linux"]}]}
---

## Symptom

OBSERVED: the change says "Windows rooted paths without a drive still depend on the process's current drive" and rejects them. It records no concrete wrong-file incident.

## Repro

Run in Node (the win32 parser is available on any host):
```js
const p = require('node:path').win32;
console.log(p.isAbsolute('\\config'));
console.log(p.resolve('C:\\work', '\\config'));
console.log(p.resolve('D:\\work', '\\config'));
```
The parser regards the rooted form as absolute while each resolved result uses the supplied drive. This is an inferred standalone reproduction.

## Cause

A single leading separator roots a path on the current drive but does not identify the drive. The term absolute in the parser does not guarantee a fully qualified path.

## Workaround

Require an explicit drive root or a complete UNC server and share for a stable Windows path. Reject drive-relative forms too; validate with the target platform rules.

Rust exposes a related validation trap for this same drive-dependent path: on Windows `Path::new(r"\config").has_root()` is true but `is_absolute()` is false, while Node's win32 parser calls it absolute. GOAT's source comments describe this distinction and its Windows-only test expects resolution to the current drive root; they do not record a live wrong-file incident. For inputs that must stay relative, reject both `RootDir` and `Prefix` components (as well as parent traversal where applicable), rather than relying only on `is_absolute()`. This differs from requiring a fully qualified drive or UNC path for a stable absolute input.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Sources

- [lidge-jun/opencodex@07161c5b95](https://github.com/lidge-jun/opencodex/commit/07161c5b951ac94e602e9829536ac711b9bcc03a)
- [lidge-jun/opencodex: src/clients/client-path.ts](https://github.com/lidge-jun/opencodex/blob/07161c5b951ac94e602e9829536ac711b9bcc03a/src/clients/client-path.ts#L24-L39)
- [goat-si/goat@4499ef2514](https://github.com/goat-si/goat/commit/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f)
- [goat-si/goat: crates/goat2-host-ports/src/mcp/workspace_path.rs](https://github.com/goat-si/goat/blob/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f/crates/goat2-host-ports/src/mcp/workspace_path.rs#L17-L25)
- [goat-si/goat@43ea12e077](https://github.com/goat-si/goat/commit/43ea12e077ed6b644bb47871cdb9b40924c73698)
- [goat-si/goat: crates/goat2-host-forge/src/forge/git_actions.rs](https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-host-forge/src/forge/git_actions.rs#L349-L368)
- [goat-si/goat: crates/goat2-engine-acp/src/policy.rs](https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-engine-acp/src/policy.rs#L600-L619)
