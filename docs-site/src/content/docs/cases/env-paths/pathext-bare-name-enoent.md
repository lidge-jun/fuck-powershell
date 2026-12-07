---
title: "An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there"
description: "A test fixture (or dotfiles setup) drops an extensionless shebang script named codex into a PATH directory — the POSIX way. Windows spawn returns ENOENT. The file exists, is on PATH, and chmod 755 \"succeeded\" (a no-op…"
fp: {"id":"pathext-bare-name-enoent","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-pathext-resolution","label":"pathext resolution"}],"fixes":[{"id":"workaround-pathext-extension-shim","label":"pathext extension shim"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/codexclaw/commit/b4be8c171f14e1fdbeec006f0fe5496a7e2caeac","label":"lidge-jun/codexclaw@b4be8c171f"},{"url":"https://github.com/goat-si/goat/pull/4165","label":"goat-si/goat#4165"},{"url":"https://github.com/goat-si/goat/blob/90fe4a41e4ccf730da2be50a47903f7d56274779/crates/goat2-host-device/src/device/toolchain.rs#L562-L600","label":"goat-si/goat: crates/goat2-host-device/src/device/toolchain.rs"},{"url":"https://github.com/goat-si/goat/pull/4150","label":"goat-si/goat#4150"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-host-service/src/service/runtime_install_windows.rs#L184-L207","label":"goat-si/goat: crates/goat2-host-service/src/service/runtime_install_windows.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-acp/src/probe_support.rs#L429-L434","label":"goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/f490a80b3b4eee35f97d78b0a46ed6958507311a","label":"lidge-ai/ima2-gen@f490a80b3b"},{"url":"https://github.com/lidge-jun/opencodex/pull/9408","label":"lidge-jun/opencodex#9408"},{"url":"https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/providers/provider-agy-acp-quota.test.ts","label":"lidge-jun/opencodex: tests/providers/provider-agy-acp-quota.test.ts"}],"summary":"A test fixture (or dotfiles setup) drops an extensionless shebang script named codex into a PATH directory — the POSIX way. Windows spawn returns ENOENT. The file exists, is on PATH, and chmod 755 \"succeeded\" (a no-op…","fixAnchor":"workaround","src":"cases/windows/env-paths/pathext-bare-name-enoent.md","related":[{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"path-dot-hijacks-bare-npm","category":"env-paths","title":"A '.' entry on PATH lets the repo you just opened execute its own npm","os":["windows","macos","linux"]},{"id":"pathext-exe-beats-cmd","category":"env-paths","title":"A sibling .exe silently beats your .cmd shim — PATHEXT rank order","os":["windows"]},{"id":"npm-ps1-not-comspec","category":"aliases","title":"npm's .ps1 shim wins the PATH race and nothing can run it","os":["windows"]}]}
---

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

## An absolute path does not help either (OpenCodex, 2026-12-07)

Skipping PATH lookup does not rescue the fixture. OpenCodex's `quota dispatch probes an
agy-acp adapter` test wrote an extensionless `#!<node>` script, ran `chmod 0o755`, and
passed its absolute path through `OPENCODEX_AGY_BIN`. CreateProcess still needs a
PE image or a PATHEXT-dispatched script, and spawning without a shell does not read the
shebang, so the version probe failed. The product code turned that into "adapter
unavailable", and the test saw only `customWindows` as `undefined`, with no spawn error in
the assertion (full-matrix CI run 47802784680, windows shard 14/14). PR #9408 (merged as
`a0a3a59d7c`) runs that real-process case on POSIX only; Windows child handling stays
covered by injected-platform tests. When a probe maps every spawn failure to
"unavailable", log or assert the underlying spawn error so this shows up as a launch
failure rather than a missing value.

## Sources

- [lidge-jun/codexclaw@b4be8c171f](https://github.com/lidge-jun/codexclaw/commit/b4be8c171f14e1fdbeec006f0fe5496a7e2caeac)
- [goat-si/goat#4165](https://github.com/goat-si/goat/pull/4165)
- [goat-si/goat: crates/goat2-host-device/src/device/toolchain.rs](https://github.com/goat-si/goat/blob/90fe4a41e4ccf730da2be50a47903f7d56274779/crates/goat2-host-device/src/device/toolchain.rs#L562-L600)
- [goat-si/goat#4150](https://github.com/goat-si/goat/pull/4150)
- [goat-si/goat: crates/goat2-host-service/src/service/runtime_install_windows.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-host-service/src/service/runtime_install_windows.rs#L184-L207)
- [goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-acp/src/probe_support.rs#L429-L434)
- [lidge-ai/ima2-gen@f490a80b3b](https://github.com/lidge-ai/ima2-gen/commit/f490a80b3b4eee35f97d78b0a46ed6958507311a)
- [lidge-jun/opencodex#9408](https://github.com/lidge-jun/opencodex/pull/9408)
- [lidge-jun/opencodex: tests/providers/provider-agy-acp-quota.test.ts](https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/providers/provider-agy-acp-quota.test.ts)
