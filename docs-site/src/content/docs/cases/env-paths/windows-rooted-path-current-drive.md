---
title: "A rooted Windows path can still depend on the current drive"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "windows rooted PATH current drive"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#win32-path-normalization">win32-path-normalization</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">win32 path normalization</span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/07161c5b951ac94e602e9829536ac711b9bcc03a>
- <https://github.com/lidge-jun/opencodex/blob/07161c5b951ac94e602e9829536ac711b9bcc03a/src/clients/client-path.ts#L24-L39>
- <https://github.com/goat-si/goat/commit/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f>
- <https://github.com/goat-si/goat/blob/4499ef2514ae1ab7118a0142b7d8ba224cb22c1f/crates/goat2-host-ports/src/mcp/workspace_path.rs#L17-L25>
- <https://github.com/goat-si/goat/commit/43ea12e077ed6b644bb47871cdb9b40924c73698>
- <https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-host-forge/src/forge/git_actions.rs#L349-L368>
- <https://github.com/goat-si/goat/blob/43ea12e077ed6b644bb47871cdb9b40924c73698/crates/goat2-engine-acp/src/policy.rs#L600-L619>
