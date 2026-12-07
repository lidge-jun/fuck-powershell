---
title: "bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies"
description: "Any Node program that spawns a package-manager CLI dies on Windows, and the two obvious spellings fail with two different errors, which sends you down two different wrong paths:"
fp: {"id":"spawn-npm-enoent-einval","category":"aliases","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-npm","label":"npm"}],"failsAs":[{"id":"error-enoent","label":"enoent"},{"id":"error-einval","label":"einval"}],"mechanisms":[{"id":"mechanism-pathext-resolution","label":"pathext resolution"},{"id":"mechanism-cmd-bat-spawn-hardening","label":"cmd bat spawn hardening"},{"id":"mechanism-exe-only-bare-name-lookup","label":"exe only bare name lookup"}],"fixes":[{"id":"workaround-comspec-dispatch","label":"comspec dispatch"}],"unsafe":[{"id":"workaround-shell-true","label":"shell true"}],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/1","label":"lidge-jun/fuck-powershell#1"},{"url":"https://github.com/lidge-jun/opencodex/commit/9eaff979748d5b85b03d7529131472515a87a7e8","label":"lidge-jun/opencodex@9eaff97974"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/911b74ad31e6c23cb03c80f1c456c36da05eef3b","label":"lidge-jun/cli-jaw@911b74ad31"},{"url":"https://github.com/goat-si/goat/pull/4165","label":"goat-si/goat#4165"},{"url":"https://github.com/goat-si/goat/blob/90fe4a41e4ccf730da2be50a47903f7d56274779/crates/goat2-host-device/src/device/toolchain.rs#L422-L433","label":"goat-si/goat: crates/goat2-host-device/src/device/toolchain.rs"},{"url":"https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/docs/design/windows-landmine-audit.md#L57","label":"goat-si/goat: docs/design/windows-landmine-audit.md"},{"url":"https://doc.rust-lang.org/std/process/struct.Command.html","label":"doc.rust-lang.org/std/process/struct.Command.html"},{"url":"https://blog.rust-lang.org/2024/04/09/cve-2024-24576/","label":"blog.rust-lang.org/2024/04/09/cve-2024-24576"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/fa2f2d3e2148a7f7337c93c7cb808c7662ccdd77","label":"lidge-ai/ima2-gen@fa2f2d3e21"},{"url":"https://github.com/goat-si/goat/commit/52fe185dda518c3a235b233bbaca762c73f32012","label":"goat-si/goat@52fe185dda"},{"url":"https://github.com/goat-si/goat/commit/a523b0036eb383faff1d7775ccd2e61f65dd43cd","label":"goat-si/goat@a523b0036e"},{"url":"https://github.com/goat-si/goat/commit/b7f954a9041ee4524552ad0993e8b7711c86ff8a","label":"goat-si/goat@b7f954a904"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/0d2b78f558072927459bd383162b88664c0cd6ef","label":"lidge-ai/ima2-gen@0d2b78f558"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/0db9ee3a3dfcf0cfaa28966a1cab874e926ba19d","label":"lidge-ai/ima2-gen@0db9ee3a3d"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/160b27b5ff9d7cd8d767951fd7080023acfbb79f","label":"lidge-ai/ima2-gen@160b27b5ff"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/d4e9068ea350b912457200cdab02c2a63620d156","label":"lidge-ai/ima2-gen@d4e9068ea3"},{"url":"https://github.com/lidge-jun/opencodex/commit/0af17fbfdee0ce74ffa6dbdec2b6413b05b6ec89","label":"lidge-jun/opencodex@0af17fbfde"},{"url":"https://github.com/lidge-jun/opencodex/commit/1e3cd678e4f90c962ad9e738e79fd4e90250f5da","label":"lidge-jun/opencodex@1e3cd678e4"},{"url":"https://github.com/lidge-jun/opencodex/commit/29849bb00a844728d874a8c02e1a159cbd7386f0","label":"lidge-jun/opencodex@29849bb00a"},{"url":"https://github.com/lidge-jun/opencodex/commit/3569242637389d79635889b051be49bb6a666b8e","label":"lidge-jun/opencodex@3569242637"},{"url":"https://github.com/lidge-jun/opencodex/commit/bc774699b1d3d31f8e0f6517a336acac1c4bb3b1","label":"lidge-jun/opencodex@bc774699b1"}],"summary":"Any Node program that spawns a package-manager CLI dies on Windows, and the two obvious spellings fail with two different errors, which sends you down two different wrong paths:","fixAnchor":"workaround","src":"cases/windows/aliases/spawn-npm-enoent-einval.md","related":[{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"npm-global-install-is-only-shims","category":"aliases","title":"npm install -g on Windows leaves only shims on PATH, so a program that starts CLIs without a shell cannot run the CLI it found","os":["windows"]},{"id":"path-dot-hijacks-bare-npm","category":"env-paths","title":"A '.' entry on PATH lets the repo you just opened execute its own npm","os":["windows","macos","linux"]},{"id":"pathext-exe-beats-cmd","category":"env-paths","title":"A sibling .exe silently beats your .cmd shim — PATHEXT rank order","os":["windows"]}]}
---

## Symptom

Any Node program that spawns a package-manager CLI dies on Windows, and the two
obvious spellings fail with two *different* errors, which sends you down two
different wrong paths:

```
spawnSync npm ENOENT
spawnSync npm.cmd EINVAL
```

`ENOENT` reads as "npm is not installed" and `EINVAL` reads as "bad arguments".
Neither is true. npm works fine from the same shell.

## Repro

```js
const { spawnSync } = require("node:child_process");
spawnSync("npm", ["--version"], { encoding: "utf8" }).error.code;     // ENOENT
spawnSync("npm.cmd", ["--version"], { encoding: "utf8" }).error.code; // EINVAL
```

Verified on Windows 11, Node 22.14 and 24.19.

## Cause

Two unrelated facts stacked:

1. There is no file named `npm` on disk. PATHEXT resolution is a *shell*
   behavior, and `spawnSync` without `shell: true` does not perform it, so the
   bare name genuinely does not exist -> `ENOENT`.
2. `npm.cmd` does exist, but Node refuses to spawn `.cmd`/`.bat` shell-less
   after the CVE-2024-27980 hardening -> `EINVAL`.

So the correct-looking fix for the first error walks straight into the second.

## Why `shell: true` is not the answer

It is the first thing everyone reaches for, and it is a security regression when
the command is user-supplied: Node does not escape cmd metacharacters in that
mode, so an argument containing `&` or `^` becomes command injection. This repo's
own `oss-native-arg-quoting` case is the same wound from the other side.

## Workaround

Resolve the command yourself, then route by extension:

```js
// PATH x PATHEXT walk -> absolute path
// .exe  -> spawn directly
// .cmd/.bat -> cmd.exe /d /s /c "<caret-escaped line>" with
//             windowsVerbatimArguments: true
```

Prefer `.exe` over `.cmd`, and never `.ps1` (see `npm-ps1-not-comspec`).

---

`npm-ps1-not-comspec` covers the `.ps1` shim winning the PATH race. This is the
adjacent trap: the `.cmd` shim is the one you are *told* to prefer, and Node
refuses it too. Worth its own entry because the fix is different (an escaped
ComSpec hop, not a preference reorder) and the error pair is what people search.

## Real-world hit

lidge-jun/codexclaw#40 — `cxc receipt test -- npm test` could not run on Windows,
which blocked the documented path to close a work phase.
Fix: https://github.com/lidge-jun/codexclaw/commit/5c03acb

## Rust analog: Command::new("npm") (GOAT 2, 2026-12-07)

Rust's std reaches the ENOENT half by a different route. `Command::new("npm")`
searches PATH with only `.exe` appended (Rust's documentation: "the .exe extension
may be omitted"). Node ships `npm.cmd`, so the spawn fails with NotFound. GOAT 2's
device toolchain spawned bare `npm` and `pnpm` this way, so every device-tool install
failed with "needs npm, which is not on the GOAT server's PATH" (source audit,
goat-si/goat #4159).

Rust has no EINVAL half. Since Rust 1.77.2 (CVE-2024-24576), std quotes arguments for a
`.cmd` or `.bat` target and refuses arguments that cmd.exe would reinterpret. The fix
is the resolver above with a simpler last step: resolve the name by PATHEXT over
absolute PATH entries and spawn the resolved `npm.cmd` path directly. PR #4165 (merged
as `90fe4a41e4`) does this, and its ignored Windows test `bare_npm_runs_on_windows`
expects NotFound before the fix. The GOAT lane reported that this PC1 run failed before the fix and passed after it; that result is not yet in the PR's public record.

## Sources

- [lidge-jun/fuck-powershell#1](https://github.com/lidge-jun/fuck-powershell/issues/1)
- [lidge-jun/opencodex@9eaff97974](https://github.com/lidge-jun/opencodex/commit/9eaff979748d5b85b03d7529131472515a87a7e8)
- [lidge-jun/cli-jaw@911b74ad31](https://github.com/lidge-jun/cli-jaw/commit/911b74ad31e6c23cb03c80f1c456c36da05eef3b)
- [goat-si/goat#4165](https://github.com/goat-si/goat/pull/4165)
- [goat-si/goat: crates/goat2-host-device/src/device/toolchain.rs](https://github.com/goat-si/goat/blob/90fe4a41e4ccf730da2be50a47903f7d56274779/crates/goat2-host-device/src/device/toolchain.rs#L422-L433)
- [goat-si/goat: docs/design/windows-landmine-audit.md](https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/docs/design/windows-landmine-audit.md#L57)
- [doc.rust-lang.org/std/process/struct.Command.html](https://doc.rust-lang.org/std/process/struct.Command.html)
- [blog.rust-lang.org/2024/04/09/cve-2024-24576](https://blog.rust-lang.org/2024/04/09/cve-2024-24576/)
- [lidge-ai/ima2-gen@fa2f2d3e21](https://github.com/lidge-ai/ima2-gen/commit/fa2f2d3e2148a7f7337c93c7cb808c7662ccdd77)
- [goat-si/goat@52fe185dda](https://github.com/goat-si/goat/commit/52fe185dda518c3a235b233bbaca762c73f32012)
- [goat-si/goat@a523b0036e](https://github.com/goat-si/goat/commit/a523b0036eb383faff1d7775ccd2e61f65dd43cd)
- [goat-si/goat@b7f954a904](https://github.com/goat-si/goat/commit/b7f954a9041ee4524552ad0993e8b7711c86ff8a)
- [lidge-ai/ima2-gen@0d2b78f558](https://github.com/lidge-ai/ima2-gen/commit/0d2b78f558072927459bd383162b88664c0cd6ef)
- [lidge-ai/ima2-gen@0db9ee3a3d](https://github.com/lidge-ai/ima2-gen/commit/0db9ee3a3dfcf0cfaa28966a1cab874e926ba19d)
- [lidge-ai/ima2-gen@160b27b5ff](https://github.com/lidge-ai/ima2-gen/commit/160b27b5ff9d7cd8d767951fd7080023acfbb79f)
- [lidge-ai/ima2-gen@d4e9068ea3](https://github.com/lidge-ai/ima2-gen/commit/d4e9068ea350b912457200cdab02c2a63620d156)
- [lidge-jun/opencodex@0af17fbfde](https://github.com/lidge-jun/opencodex/commit/0af17fbfdee0ce74ffa6dbdec2b6413b05b6ec89)
- [lidge-jun/opencodex@1e3cd678e4](https://github.com/lidge-jun/opencodex/commit/1e3cd678e4f90c962ad9e738e79fd4e90250f5da)
- [lidge-jun/opencodex@29849bb00a](https://github.com/lidge-jun/opencodex/commit/29849bb00a844728d874a8c02e1a159cbd7386f0)
- [lidge-jun/opencodex@3569242637](https://github.com/lidge-jun/opencodex/commit/3569242637389d79635889b051be49bb6a666b8e)
- [lidge-jun/opencodex@bc774699b1](https://github.com/lidge-jun/opencodex/commit/bc774699b1d3d31f8e0f6517a336acac1c4bb3b1)
