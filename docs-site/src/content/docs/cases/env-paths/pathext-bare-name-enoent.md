---
title: "An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "PATHEXT bare name ENOENT"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#pathext-resolution">pathext-resolution</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">node, rust, windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">pathext resolution</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">pathext extension shim</span></span></div></div>

## Symptom

A test fixture (or dotfiles setup) drops an extensionless shebang script named
`codex` into a PATH directory — the POSIX way. Windows spawn returns ENOENT.
The file exists, is on PATH, and chmod 755 "succeeded" (a no-op on NTFS).

## Repro

```js
// binDir/codex  (#!/bin/sh script, no extension), binDir on PATH:
spawnSync("codex");        // ENOENT — never a candidate
```

## Cause

CreateProcess/PATHEXT resolution only tries the extensions in PATHEXT
(.COM;.EXE;.BAT;.CMD;...). An extensionless file is not in the candidate set at
all — there is no execute bit to save it, because NTFS ignores POSIX modes.
Distinct from npm-ps1-not-comspec (a WRONG shim wins) and pathext-exe-beats-cmd
(rank order): here NOTHING PATHEXT-legal exists, so resolution finds nothing.

## Workaround

- Ship .cmd (or .exe) alongside any extensionless POSIX shim when Windows is a
  target; fixtures must create platform-appropriate shims.
- Diagnosis rule: "ENOENT but the file is right there on PATH" on Windows =
  check the extension against PATHEXT first.

## The mirror image: a resolver that tries the bare name first (GOAT 2, 2026-12-07)

npm puts an extensionless sh script next to every `.cmd` shim
(`npm-global-install-is-only-shims`). A hand-written resolver that tries the bare name
before PATHEXT's extensions finds that script and hands it to CreateProcess, which
cannot run it. GOAT 2's device toolchain resolved `npm` to npm's sh script this way,
and could also take `.\node.exe` from a relative `.` PATH entry (source audit). PR #4165
(merged as `90fe4a41e4`) changes the Windows lookup to absolute PATH entries only,
with PATHEXT's extensions in order and never the bare name.

The opposite mistake is reading an unset or empty PATHEXT as "no extensions", which
finds nothing. Windows' default is `.COM;.EXE;.BAT;.CMD`, and the resolvers added in
PR #4150 fall back to it.

A presence probe has the same blind spot. GOAT's `executable_exists` at `3f4a5f0`
still tries the empty extension first, so for a failure classifier it reports the sh
shim as present even though Windows cannot start it (INFERRED from source). Whether a
file is on PATH and whether Windows can start it are different questions; resolvers
and probes should answer the second.

## Refs

- <https://github.com/lidge-jun/codexclaw/commit/b4be8c171f14e1fdbeec006f0fe5496a7e2caeac>
- <https://github.com/goat-si/goat/pull/4165>
- <https://github.com/goat-si/goat/blob/90fe4a41e4ccf730da2be50a47903f7d56274779/crates/goat2-host-device/src/device/toolchain.rs#L562-L600>
- <https://github.com/goat-si/goat/pull/4150>
- <https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-host-service/src/service/runtime_install_windows.rs#L184-L207>
- <https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-acp/src/probe_support.rs#L429-L434>
- <https://github.com/lidge-ai/ima2-gen/commit/f490a80b3b4eee35f97d78b0a46ed6958507311a>
