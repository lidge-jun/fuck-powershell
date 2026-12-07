---
title: "a detached background process has no console, so every console program it starts opens its own empty Windows Terminal window"
description: "A desktop app starts its background server, and from then on empty Windows Terminal windows keep appearing: a handful at startup, then more every 10 to 30 seconds. They are blank or transparent, and no log mentions…"
fp: {"id":"detached-child-console-windows","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-git","label":"git"}],"failsAs":[],"mechanisms":[{"id":"mechanism-detached-process-no-console","label":"detached process no console"},{"id":"mechanism-console-allocation","label":"console allocation"}],"fixes":[{"id":"workaround-create-no-window","label":"create no window"}],"unsafe":[{"id":"workaround-detached-process","label":"detached process"}],"refs":[{"url":"https://github.com/goat-si/goat/pull/4136","label":"goat-si/goat#4136"},{"url":"https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-engine-api/src/spawn_guard.rs#L67-L102","label":"goat-si/goat: crates/goat2-engine-api/src/spawn_guard.rs"},{"url":"https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/apps/desktop/src/hostSupervisor.ts#L879-L885","label":"goat-si/goat: apps/desktop/src/hostSupervisor.ts"},{"url":"https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/docs/design/devlog/2026-12-07-windows-background-consoles.md#L32-L41","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-background-consoles.md"},{"url":"https://github.com/libuv/libuv/blob/v1.51.0/src/win/process.c#L1034-L1065","label":"libuv/libuv: src/win/process.c"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags","label":"learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags"},{"url":"https://learn.microsoft.com/en-us/windows/console/creation-of-a-console","label":"learn.microsoft.com/en-us/windows/console/creation-of-a-console"},{"url":"https://learn.microsoft.com/en-us/windows/terminal/install","label":"learn.microsoft.com/en-us/windows/terminal/install"},{"url":"https://nodejs.org/api/child_process.html","label":"nodejs.org/api/child_process.html"}],"summary":"A desktop app starts its background server, and from then on empty Windows Terminal windows keep appearing: a handful at startup, then more every 10 to 30 seconds. They are blank or transparent, and no log mentions…","fixAnchor":"workaround","src":"cases/windows/ci-agents/detached-child-console-windows.md","related":[{"id":"windowstyle-hidden-vs-windowshide","category":"args-quoting","title":"-WindowStyle Hidden still flashes a console window","os":["windows"]},{"id":"scheduled-console-host-allocates-console","category":"ci-agents","title":"a logon scheduled task that starts a console program gets a console window, and the manifest fix works only on Windows 11 24H2 and later","os":["windows"]}]}
---

## Symptom

A desktop app starts its background server, and from then on empty Windows Terminal
windows keep appearing: a handful at startup, then more every 10 to 30 seconds. They
are blank or transparent, and no log mentions them. Closing them changes nothing,
because new ones follow. Their rhythm matches the server's background polling (git
status, CLI version checks), not anything the user did.

What GOAT 2 saw (OBSERVED):

- PC1 (Windows 11, build 26200): the owner reported 8 to 10 empty Terminal windows at
  startup and more as polling ran.
- A Windows 11 scratch host on the unpatched build (`48779df28a`): over project
  creation, git status, provider refresh, thread creation, an embedded terminal and
  three idle minutes, a desktop-wide sampler counted 22 newly visible top-level
  terminal windows. The same workload on the patched build counted 0.
- Devin's clean Windows Server 2022 (build 20348) ran the patched build hidden for
  120 seconds, polling every ~125 ms with screenshots at 30 and 90 seconds, and saw
  no console or Terminal window. That run started no provider CLI.

## Repro

Built from the mechanism below. The measured runs above used GOAT's Rust server,
not this script.

```js
// launcher.js: the "desktop app" starts its server detached
const { spawn } = require("node:child_process");
spawn(process.execPath, ["server.js"], {
  detached: true,      // DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP
  windowsHide: true,   // CREATE_NO_WINDOW, ignored next to DETACHED_PROCESS
  stdio: "ignore",
}).unref();

// server.js: the server polls git like any IDE backend
const { execFile } = require("node:child_process");
setInterval(() => execFile("git", ["status"]), 10_000);   // no windowsHide
```

With Windows Terminal as the default terminal application, each `git status` opens
a new empty Terminal window. Add `windowsHide: true` to the `execFile` call and the
windows stop.

## Cause

Three documented behaviors line up.

1. In libuv, Node's `detached: true` becomes `DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP`,
   and `windowsHide: true` adds `CREATE_NO_WINDOW` only when no stdio handle is
   inherited (`src/win/process.c`). Microsoft's process creation flags page says
   `CREATE_NO_WINDOW` "is ignored if ... it is used with either CREATE_NEW_CONSOLE or
   DETACHED_PROCESS". The detached child therefore has no console at all, hidden or
   otherwise.
2. A console program (git.exe, cmd.exe, powershell.exe, most CLIs) started by a
   process without a console, and without `CREATE_NO_WINDOW` or `DETACHED_PROCESS`,
   gets a new console of its own ("Creation of a Console").
3. On Windows 11 the default terminal application can be Windows Terminal, which then
   shows each new console as a Terminal window. The child's output goes to pipes, so
   the window stays empty.

The detached process is invisible, but it has no console to pass on, so every console
child it starts allocates a new one. A child started with `CREATE_NO_WINDOW` instead
gets a console without a window, and its own console children inherit that hidden
console (the `NoConsoleWindow` comment in GOAT's `spawn_guard.rs`). The fix therefore
belongs on the children.

INFERRED: with the classic console host as the default terminal, the same children
would show conhost windows. GOAT observed only Terminal windows.

## Workaround

Start every console child of a process that has no console with `CREATE_NO_WINDOW`:

```rust
const CREATE_NO_WINDOW: u32 = 0x0800_0000;
#[cfg(windows)]
std::os::windows::process::CommandExt::creation_flags(&mut cmd, CREATE_NO_WINDOW | extra);
```

`creation_flags` replaces any flags set before, so a site that also needs
`CREATE_NEW_PROCESS_GROUP` or `CREATE_BREAKAWAY_FROM_JOB` must pass them in the same
call. GOAT 2 wraps this in a `NoConsoleWindow` trait for `std` and `tokio` commands
(PR #4136) and adds a source ratchet (`windows-visible-child`, 0 allowed) so that a
new bare `Command::new` cannot bring the windows back.

In Node, pass `windowsHide: true` to every spawn and exec in the background process
and keep stdio piped or ignored, because libuv drops `CREATE_NO_WINDOW` when any
stdio handle is inherited.

If you control how the background process itself starts, do not detach it to hide
it. `detached: false` with `windowsHide: true` gives it a hidden console that its
console children inherit; a GUI-subsystem launcher is the other route. Both are
INFERRED from the flag semantics: GOAT 2 kept the detached start
(`hostSupervisor.ts`) and fixed every child instead.

`DETACHED_PROCESS` hides only the first process, and every console program below it
gets a window of its own.

---

`windowstyle-hidden-vs-windowshide` is the single-flash version of this mechanism:
one console program started from a GUI parent. Here the parent hides itself
correctly, and the windows come from its children.

## Sources

- [goat-si/goat#4136](https://github.com/goat-si/goat/pull/4136)
- [goat-si/goat: crates/goat2-engine-api/src/spawn_guard.rs](https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-engine-api/src/spawn_guard.rs#L67-L102)
- [goat-si/goat: apps/desktop/src/hostSupervisor.ts](https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/apps/desktop/src/hostSupervisor.ts#L879-L885)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-background-consoles.md](https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/docs/design/devlog/2026-12-07-windows-background-consoles.md#L32-L41)
- [libuv/libuv: src/win/process.c](https://github.com/libuv/libuv/blob/v1.51.0/src/win/process.c#L1034-L1065)
- [learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags](https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags)
- [learn.microsoft.com/en-us/windows/console/creation-of-a-console](https://learn.microsoft.com/en-us/windows/console/creation-of-a-console)
- [learn.microsoft.com/en-us/windows/terminal/install](https://learn.microsoft.com/en-us/windows/terminal/install)
- [nodejs.org/api/child_process.html](https://nodejs.org/api/child_process.html)
