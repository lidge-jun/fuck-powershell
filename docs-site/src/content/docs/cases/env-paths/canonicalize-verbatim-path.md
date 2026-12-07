---
title: "Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path"
description: "One call, std::fs::canonicalize, produced three unrelated-looking failures in GOAT 2:"
fp: {"id":"canonicalize-verbatim-path","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-rust","label":"rust"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-git","label":"git"},{"id":"command-schtasks","label":"schtasks"},{"id":"command-powershell","label":"powershell"}],"failsAs":[{"id":"error-not-a-git-repository","label":"not a git repository"}],"mechanisms":[{"id":"mechanism-verbatim-canonical-path","label":"verbatim canonical path"},{"id":"mechanism-win32-path-normalization","label":"win32 path normalization"}],"fixes":[{"id":"workaround-simplify-verbatim-path","label":"simplify verbatim path"}],"unsafe":[{"id":"workaround-strip-verbatim-prefix-blindly","label":"strip verbatim prefix blindly"}],"refs":[{"url":"https://github.com/goat-si/goat/pull/4129","label":"goat-si/goat#4129"},{"url":"https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L442-L452","label":"goat-si/goat: crates/goat2-host-service/src/service/windows.rs"},{"url":"https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L517","label":"goat-si/goat: crates/goat2-host-service/src/service/windows.rs"},{"url":"https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/task.rs#L434-L440","label":"goat-si/goat: crates/goat2-host-service/src/service/task.rs"},{"url":"https://github.com/goat-si/goat/pull/4158","label":"goat-si/goat#4158"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-engine-api/src/verbatim.rs#L1-L18","label":"goat-si/goat: crates/goat2-engine-api/src/verbatim.rs"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-host-terminal/src/terminal/service.rs#L807","label":"goat-si/goat: crates/goat2-host-terminal/src/terminal/service.rs"},{"url":"https://doc.rust-lang.org/std/fs/fn.canonicalize.html","label":"doc.rust-lang.org/std/fs/fn.canonicalize.html"},{"url":"https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file","label":"learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file"},{"url":"https://github.com/lidge-jun/opencodex/commit/d9faa0203036392441fdbb331c08ea713de95831","label":"lidge-jun/opencodex@d9faa02030"}],"summary":"One call, std::fs::canonicalize, produced three unrelated-looking failures in GOAT 2:","fixAnchor":"workaround","src":"cases/windows/env-paths/canonicalize-verbatim-path.md","related":[{"id":"windows-rooted-path-current-drive","category":"env-paths","title":"A rooted Windows path can still depend on the current drive","os":["windows"]},{"id":"windows-dotdot-reparse-lexical","category":"env-paths","title":"A Windows link target containing dot dot can resolve differently from POSIX","os":["windows"]},{"id":"test-path-trailing-whitespace","category":"env-paths","title":"Test-Path says True for a path with trailing whitespace that Node cannot open","os":["windows"]},{"id":"esm-is-main-file-url","category":"env-paths","title":"the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing","os":["windows","macos"]},{"id":"basename-split-slash-only","category":"parsing","title":"your allowlist matches on a basename computed with split slash, so every Windows client silently bypasses it","os":["windows","macos","linux"]}]}
---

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

## Sources

- [goat-si/goat#4129](https://github.com/goat-si/goat/pull/4129)
- [goat-si/goat: crates/goat2-host-service/src/service/windows.rs](https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L442-L452)
- [goat-si/goat: crates/goat2-host-service/src/service/windows.rs](https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L517)
- [goat-si/goat: crates/goat2-host-service/src/service/task.rs](https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/task.rs#L434-L440)
- [goat-si/goat#4158](https://github.com/goat-si/goat/pull/4158)
- [goat-si/goat: crates/goat2-engine-api/src/verbatim.rs](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-engine-api/src/verbatim.rs#L1-L18)
- [goat-si/goat: crates/goat2-host-terminal/src/terminal/service.rs](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-host-terminal/src/terminal/service.rs#L807)
- [doc.rust-lang.org/std/fs/fn.canonicalize.html](https://doc.rust-lang.org/std/fs/fn.canonicalize.html)
- [learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)
- [lidge-jun/opencodex@d9faa02030](https://github.com/lidge-jun/opencodex/commit/d9faa0203036392441fdbb331c08ea713de95831)
