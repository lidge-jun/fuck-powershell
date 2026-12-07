---
title: "npm install -g on Windows leaves only shims on PATH, so a program that starts CLIs without a shell cannot run the CLI it found"
description: "A tool that drives coding-agent CLIs reports them missing right after they were installed. npm i -g @openai/codex succeeded and codex --version works in a terminal, yet the host says Codex is not installed, or \"is a…"
fp: {"id":"npm-global-install-is-only-shims","category":"aliases","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-rust","label":"rust"},{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-npm","label":"npm"}],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-npm-shim-only-install","label":"npm shim only install"},{"id":"mechanism-exe-only-bare-name-lookup","label":"exe only bare name lookup"}],"fixes":[{"id":"workaround-resolve-shim-to-package-exe","label":"resolve shim to package exe"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4150","label":"goat-si/goat#4150"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-codex/src/windows_program.rs#L147-L175","label":"goat-si/goat: crates/goat2-engine-codex/src/windows_program.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-codex/src/windows_program.rs#L215-L256","label":"goat-si/goat: crates/goat2-engine-codex/src/windows_program.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-claude/src/windows_program.rs#L1-L8","label":"goat-si/goat: crates/goat2-engine-claude/src/windows_program.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-host-service/src/service/runtime_install_windows.rs#L1-L17","label":"goat-si/goat: crates/goat2-host-service/src/service/runtime_install_windows.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L42","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md"},{"url":"https://docs.npmjs.com/cli/v10/configuring-npm/folders","label":"docs.npmjs.com/cli/v10/configuring-npm/folders"},{"url":"https://github.com/npm/cmd-shim","label":"github.com/npm/cmd-shim"},{"url":"https://doc.rust-lang.org/std/process/struct.Command.html","label":"doc.rust-lang.org/std/process/struct.Command.html"}],"summary":"A tool that drives coding-agent CLIs reports them missing right after they were installed. npm i -g @openai/codex succeeded and codex --version works in a terminal, yet the host says Codex is not installed, or \"is a…","fixAnchor":"workaround","src":"cases/windows/aliases/npm-global-install-is-only-shims.md","related":[{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

A tool that drives coding-agent CLIs reports them missing right after they were
installed. `npm i -g @openai/codex` succeeded and `codex --version` works in a
terminal, yet the host says Codex is not installed, or "is a script". Claude Code
installed with Anthropic's native installer reads as not installed as well.

On PC1 (Windows 11), GOAT 2's Codex worked only because its binary path had been set
by hand to the exe buried inside the npm package. A fresh machine had no such
setting.

## Repro

OBSERVED on Devin's clean Windows Server 2022 (build 20348) with Node 24, 2026-12-07:

```text
> npm i -g @openai/codex @anthropic-ai/claude-code
> npm prefix -g
<the Node folder>              (PC1: %APPDATA%\npm)

<prefix>\codex       sh script for Git Bash
<prefix>\codex.cmd   last line: ... "%_prog%"  "%dp0%\node_modules\@openai\codex\bin\codex.js" %*
<prefix>\codex.ps1
<prefix>\claude.cmd  last line: "%dp0%\node_modules\@anthropic-ai\claude-code\bin\claude.exe"   %*

real Codex binary, nested in the package (not hoisted):
<prefix>\node_modules\@openai\codex\node_modules\@openai\codex-win32-x64\vendor\x86_64-pc-windows-msvc\bin\codex.exe
```

Anthropic's native installer put `claude.exe` in `%USERPROFILE%\.local\bin`, did not
add that folder to PATH, and removed the npm copy.

From a program that starts processes directly:

```rust
std::process::Command::new("codex").arg("--version").status();
// Err(NotFound): std tries codex.exe on PATH, and npm created none
```

## Cause

npm documents the layout: on Windows, global executables are linked "directly into
{prefix}" and packages go to `{prefix}\node_modules`. The links are cmd-shim
launchers (`name`, `name.cmd`, `name.ps1`), not programs. `codex.cmd` starts Node on
a `.js` entry point, which in turn finds the platform binary. `claude.cmd` starts the
package's own `claude.exe`.

A host that starts no shell cannot use any of the three shims. Rust's `Command`
appends only `.exe` to a bare name, so `codex` resolves to nothing. Running
`codex.cmd` means running cmd.exe, with its argument re-parsing
(`cmd-shim-reparses-argv`), and Node refuses `.cmd` without a shell
(`spawn-npm-enoent-einval`). The extensionless `codex` is a sh script that
CreateProcess cannot run (`pathext-bare-name-enoent`).

Where the real binary lives also varies. It differs per package (Codex: a nested
platform package plus a target-triple folder; Claude: the package's `bin` folder) and
per machine (`npm prefix -g` was `%APPDATA%\npm` on PC1, npm's documented default,
and the Node folder itself on the clean machine). Guessing `%APPDATA%\npm` misses the
second case.

## Workaround

Resolve the CLI to the native exe its package ships, and refuse anything you cannot
prove:

1. Look the name up on absolute PATH entries with PATHEXT's extensions, in order. A
   `.exe` or `.com` hit is started directly.
2. For a `.cmd` hit, read the shim's last line. cmd-shim writes
   `... "%dp0%\<target>" %*` (older versions: `"%~dp0\<target>"`). Accept it only when
   the target is exactly the package's entry point (for Codex,
   `node_modules\@openai\codex\bin\codex.js`) and `package.json` beside it has the
   expected `name`.
3. Find the platform binary the way the package does (nested first, then hoisted)
   and start it if it exists.
4. For Claude Code, also check `%USERPROFILE%\.local\bin\claude.exe`, because its
   installer does not put that folder on PATH.
5. To update an npm install without a shell, ask the npm that owns the prefix
   (`npm prefix -g` equals it) and run
   `node.exe <npm-cli.js> install -g --prefix <prefix> <package>@<version>`.

GOAT 2 does all five (PR #4150). Look up the profile folder through `USERPROFILE`,
since a scheduled-task host has no `HOME` (see `homedir-escapes-test-sandbox`).

## Sources

- [goat-si/goat#4150](https://github.com/goat-si/goat/pull/4150)
- [goat-si/goat: crates/goat2-engine-codex/src/windows_program.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-codex/src/windows_program.rs#L147-L175)
- [goat-si/goat: crates/goat2-engine-codex/src/windows_program.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-codex/src/windows_program.rs#L215-L256)
- [goat-si/goat: crates/goat2-engine-claude/src/windows_program.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-claude/src/windows_program.rs#L1-L8)
- [goat-si/goat: crates/goat2-host-service/src/service/runtime_install_windows.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-host-service/src/service/runtime_install_windows.rs#L1-L17)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L42)
- [docs.npmjs.com/cli/v10/configuring-npm/folders](https://docs.npmjs.com/cli/v10/configuring-npm/folders)
- [github.com/npm/cmd-shim](https://github.com/npm/cmd-shim)
- [doc.rust-lang.org/std/process/struct.Command.html](https://doc.rust-lang.org/std/process/struct.Command.html)
