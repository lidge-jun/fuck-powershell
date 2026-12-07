# 2026-12-07 — GOAT 2 Windows round

GOAT 2's first Windows nightly week (PC1: Windows 11, build 26200; Devin clean
machine: Windows Server 2022, build 20348) hit eight landmines. Each candidate was
checked against the corpus with `fp search` / `fp errors` first; five are new
cases and the rest extend existing cases with GOAT 2 evidence.

## Plan

1. Five new cases: detached Node children opening Terminal windows, a
   scheduled console host allocating a console, a versioned task action that a
   standard token cannot rewrite, verbatim canonical paths, npm installs that are
   only shims.
2. Updates: homedir-escapes-test-sandbox (no HOME in a scheduled task),
   env-path-vs-PATH-casing (Rust map lookup), pathext-bare-name-enoent (bare name
   tried first, empty PATHEXT), kill-hits-one-pid-or-the-whole-tree (Pen children,
   suspended Job Object assignment), fsync-readonly-handle-eperm (Rust folder sync),
   spawn-npm-enoent-einval (Rust `Command::new("npm")`).
3. Citations pinned to goat-si/goat merge commits (#4129, #4136, #4150, #4159) or,
   for open PRs (#4158, #4163, #4165), to their head SHA, plus public Microsoft,
   Node, libuv, npm and Rust documentation. OBSERVED and INFERRED kept apart.
4. Regenerate graph, skill references and docs-site content; CI gates green.

## Case disposition

| GOAT 2 failure | Corpus disposition |
|---|---|
| A detached desktop-started host (Node `detached: true`, DETACHED_PROCESS) gave each git/CLI child a new console, shown as empty Windows Terminal windows; 22 visible windows to 0 after CREATE_NO_WINDOW on every child (#4136). | New `detached-child-console-windows`. The brief named `detached: false` as the fix; GOAT actually kept the detached start (`hostSupervisor.ts:883` at the merge) and fixed the children. The case records that, and presents `detached: false` as an INFERRED alternative. |
| Scheduled logon task running a console-subsystem host allocates a console; manifest `consoleAllocationPolicy=detached` (24H2+), FreeConsole on older Windows, GUI launcher in backlog (#4136). | New `scheduled-console-host-allocates-console`. NOT RUN: observation before 24H2. |
| Versioned task action plus an elevated registration (user ACE `0x120089`) made a standard-token updater roll back on PC1; the elevated run succeeded. | New `versioned-task-action-standard-token`, citing open PR #4158 at its head. Access denied is INFERRED from the ACE; PC1 captured exit 1 only. |
| `fs::canonicalize` verbatim paths: updater "not canonical" (#4129), git refusals, PowerShell `FileSystem::\\?\` prompt (#4158). | New `canonicalize-verbatim-path`. |
| npm global installs are only shims; Claude native install off PATH (#4150, Devin clean machine). | New `npm-global-install-is-only-shims`. |
| No HOME in a scheduled task (#4150). | Updated `homedir-escapes-test-sandbox`. |
| Case-sensitive `PATH` lookup in a Rust map (#4150). | Updated `env-path-vs-PATH-casing`. |
| Bare name tried before PATHEXT; empty PATHEXT default (#4150, open #4165). | Updated `pathext-bare-name-enoent`. |
| goat2-pen children accumulating; suspended Job Object assignment (open #4158). | Updated `kill-hits-one-pid-or-the-whole-tree`. |
| `File::open(dir)?.sync_all()` ERROR_ACCESS_DENIED (#4159 audit, open #4163). | Updated `fsync-readonly-handle-eperm` (+ `workaround-folder-sync-unix-only`). |
| `Command::new("npm")` appends only `.exe` (#4159 audit, open #4165). | Updated `spawn-npm-enoent-einval`. |

New ontology nodes: `runtime-rust`, four mechanisms, `error-access-denied`,
`error-not-a-git-repository` and ten workarounds (two marked unsafe with rationale).
`fp preflight --runtime rust` now maps to `runtime-rust` (CLI and MCP enum), with a CLI
test that failed before the mapping.

## Final validation

`bun scripts/lint-cases.mjs` passed (117 cases); `bun scripts/build-graph.mjs` generated
418 nodes and 880 edges; `bun scripts/validate-graph.mjs` passed with 0 warnings; the
node test suite passed 28/28 under Node and with `FP_MCP_RUNTIME=bun`;
`build-skill`, `sync-cases` and `sync-ontology` regenerated their outputs; the docs-site
build passed (125 pages).

NOT RUN: Windows-hosted runs of this repository's tests (left to CI's windows-latest
jobs); the pending PC1 runs of goat-si/goat #4158, #4163 and #4165, which these cases
cite as open.

## Follow-up (same day): the open GOAT PRs merged

#4158, #4163 and #4165 merged on goat-si/goat `goat2` after #63 landed, and #4167 and
#4169 fixed two more corpus rows. Citations that pointed at open-PR head commits now
point at merge commits (line numbers verified at each merge), and the "open" markers
are gone.

| goat-si/goat PR | Merge commit | Cases updated |
|---|---|---|
| #4158 Pen leaks, terminal cwd, backlog | `e10fda6b05cd5d76d538269ce6b3c349b5f94e50` | kill-hits-one-pid-or-the-whole-tree, canonicalize-verbatim-path, versioned-task-action-standard-token (backlog only: the task-action fix has not landed) |
| #4163 WA-1 folder sync | `6910655fb7aa181379da62ec4eb57ee8fe1359a0` | fsync-readonly-handle-eperm |
| #4165 WA-2 npm.cmd lookup | `90fe4a41e4ccf730da2be50a47903f7d56274779` | spawn-npm-enoent-einval, pathext-bare-name-enoent |
| #4167 WA-4 staging ACL | `15171dec31311039e82affdb1acca11ef65e4cc3` | env-domain-principal, icacls-inheritance-r-empty-dacl |
| #4169 WA-5 basename split | `19ae7be1ba644a2cbaf295a4243268a942a20d3e` | basename-split-slash-only |

PC1 status: the GOAT lane reported #4163 and #4165 failing on PC1 before the fix and
passing after it. Both PR bodies still say "pending", so the cases attribute the
result to the lane and say it is not yet in the public record. #4167's PC1 check is
NOT RUN as far as the public record shows.
