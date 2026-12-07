---
title: "Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path"
description: "env-paths landmine — misleading-error (both)"
sidebar:
  label: "canonicalize verbatim PATH"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#verbatim-canonical-path">verbatim-canonical-path</a><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#win32-path-normalization">win32-path-normalization</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">rust, windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">NOT A GIT REPOSITORY</span></div><div class="row"><span class="k">Mechanism</span><span class="v">verbatim canonical path, win32 path normalization</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">simplify verbatim path</span></span></div></div>

## Symptom

One call, `std::fs::canonicalize`, produced three unrelated-looking failures in GOAT 2:

1. **Every Windows service update failed** with "installed executable path is not
   canonical; refusing update". The check compared the canonical executable path
   (`\\?\C:\Users\me\AppData\Local\goat2-host\versions\v\goat2-host.exe`) with the
   `<Command>` in the task's XML (`C:\Users\me\...`), and the two never matched
   (OBSERVED; fixed in PR #4129).
2. **git refused paths that exist.** `git clone --bare \\?\C:\...\seed \\?\C:\...\sample.git`
   failed with "could not open '...sample.git/HEAD' for writing" (goat-si/goat Actions
   run 47471360984, windows-latest), and the host's background fetch failed
   `git --git-dir \\?\C:\...\.git count-objects` with "not a git repository" (run
   47519485741). As a working directory the verbatim path works: the same clone test
   passes when git is started inside it (run 47472462463).
3. **A terminal opened in a project showed**
   `PS Microsoft.PowerShell.Core\FileSystem::\\?\C:\Users\me\repo>` as its prompt,
   because the canonical path had been passed to the shell as its working directory
   (owner report on PC1; PR #4158 now passes the plain form at the terminal
   boundary).

## Repro

```rust
let p = std::fs::canonicalize(r"C:\Users\me\repo")?;
println!("{}", p.display());                        // \\?\C:\Users\me\repo
assert_eq!(p, std::path::Path::new(r"C:\Users\me\repo"));   // fails
std::process::Command::new("git")
    .arg("--git-dir").arg(p.join(".git")).arg("count-objects")
    .status()?;                                     // "not a git repository"
```

Node does not hit this: `path.resolve` is lexical and returns `C:\...`, which is why
GOAT 1 (Node) never produced verbatim paths.

## Cause

Rust documents it: "On Windows, this converts the path to use extended length path
syntax". The `\\?\` prefix tells Win32 to skip its normalization (Microsoft's naming
a file page), which is why `canonicalize` uses it: the result is exact and may exceed
MAX_PATH.

Most other software stores and expects the plain form. Task Scheduler keeps whatever
string it was given, and installers and people write `C:\...`. Rust compares paths by
component, and a verbatim disk prefix is a different prefix from a plain disk prefix,
so `\\?\C:\a` and `C:\a` are unequal even though they name one file. Git for Windows
does not accept a verbatim path as an argument (OBSERVED in the runs above).
PowerShell's FileSystem provider shows a provider-qualified path when it cannot
express its location as a drive path (INFERRED from the prompt).

## Workaround

Convert to the plain form at every boundary, and only when the conversion is exact:

- Drop `\\?\` (or turn `\\?\UNC\server\share` into `\\server\share`) only when the
  plain form names the same file: a drive or UNC root, at most 258 UTF-16 units, and
  no component that Win32 would rewrite (`.` or `..`, a trailing dot or space, a
  reserved name such as `NUL` or `COM1`, a forbidden character). Leave everything
  else, including `\\?\Volume{...}` and long paths, verbatim. The `dunce` crate
  implements this rule, and GOAT's `verbatim::plain_path` follows it.
- Compare paths after simplifying both sides. When reading a value that older builds
  stored, accept both spellings: GOAT's updater now accepts a verbatim or plain
  `<Command>` in an existing task and writes the plain form (PR #4129).
- Give external programs (git arguments, a shell's working directory, a task
  definition) the plain form, and keep the verbatim form only inside your own process
  where long paths matter.

A blind string replace of the prefix is unsafe: for the inputs listed above, the plain
form names a different file or none.

## Refs

- <https://github.com/goat-si/goat/pull/4129>
- <https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L442-L452>
- <https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L517>
- <https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/task.rs#L434-L440>
- <https://github.com/goat-si/goat/pull/4158>
- <https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-engine-api/src/verbatim.rs#L1-L18>
- <https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-host-terminal/src/terminal/service.rs#L807>
- <https://doc.rust-lang.org/std/fs/fn.canonicalize.html>
- <https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file>
- <https://github.com/lidge-jun/opencodex/commit/d9faa0203036392441fdbb331c08ea713de95831>
