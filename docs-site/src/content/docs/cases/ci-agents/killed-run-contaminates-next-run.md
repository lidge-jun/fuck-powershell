---
title: "kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree"
description: "A full-suite shard on a self-hosted Windows box wedges; you kill -9 it and move on. The NEXT run — different runtime, different branch, nothing in common with the killed one except the machine — fails 22 of 22 cases in…"
fp: {"id":"killed-run-contaminates-next-run","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-mandatory-file-locking","label":"mandatory file locking"},{"id":"mechanism-no-process-group","label":"no process group"},{"id":"mechanism-unowned-child-lifetime","label":"unowned child lifetime"}],"fixes":[{"id":"workaround-clean-fixture-debris-before-measuring","label":"clean fixture debris before measuring"},{"id":"workaround-handle-owner-snapshot-before-delete","label":"handle owner snapshot before delete"}],"unsafe":[{"id":"workaround-diagnose-from-corpus-match","label":"diagnose from corpus match"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/8d04c8048","label":"lidge-jun/opencodex@8d04c8048"},{"url":"https://github.com/lidge-jun/opencodex/blob/codex/260905-windows-suite-stabilization/devlog/_plan/260905_windows_suite_stabilization/007_acl_defect_retracted.md","label":"lidge-jun/opencodex: 260905-windows-suite-stabilization/devlog/_plan/260905_windows_suite_stabilization/007_acl_defect_retracted.md"}],"summary":"A full-suite shard on a self-hosted Windows box wedges; you kill -9 it and move on. The NEXT run — different runtime, different branch, nothing in common with the killed one except the machine — fails 22 of 22 cases in…","fixAnchor":"workaround","src":"cases/windows/ci-agents/killed-run-contaminates-next-run.md","related":[{"id":"async-child-holds-dir-after-stop","category":"env-paths","title":"rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory","os":["windows"]},{"id":"unlink-while-open-ebusy","category":"env-paths","title":"npm update fails with EBUSY because your server exited hours ago but its child process still holds the file","os":["windows"]},{"id":"atomic-rename-loses-to-scanner","category":"env-paths","title":"your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago","os":["windows"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]}]}
---

## Symptom

A full-suite shard on a self-hosted Windows box wedges; you `kill -9` it and move on. The
NEXT run — different runtime, different branch, nothing in common with the killed one except
the machine — fails 22 of 22 cases in `tests/oauth-store-multi.test.ts`, all from the
`beforeEach`:

```
error: EPERM: operation not permitted, rm 'C:\ocxwin\repo\tests\.tmp-oauth-store-multi-test'
      at removeTreeWithRetry (tests/helpers/remove-tree.ts:28:83)
      at tests/oauth-store-multi.test.ts:44          (beforeEach)
(fail) multi-account auth store > legacy single-credential auth.json ... [5274.25ms]
```

Every case takes ~5.2 s — the retry helper's full 50 × 50 ms budget. The symptom matches an
existing corpus case (`async-child-holds-dir-after-stop`: a fire-and-forget `icacls.exe` holds
the directory) precisely enough that it was diagnosed as that, planned as an 18-file migration,
and passed three audit rounds before anyone ran the falsification probe.

## Repro

```bash
# 1. start a long suite run on the box
bun test --isolate tests --shard=3/4 &
# 2. wait until a fixture directory exists under tests/.tmp-*, then kill the run hard
kill -9 <bun pid>
# 3. run any file that uses that fixture path
bun test --isolate tests/oauth-store-multi.test.ts     # → 22 fail, EPERM in beforeEach
# 4. remove the debris by hand and rerun
rm -rf tests/.tmp-oauth-store-multi-test
bun test --isolate tests/oauth-store-multi.test.ts     # → 22 pass, 1.4 s
```

Recreating the debris WITHOUT a killed run behind it also passes, so the directory itself is
not the problem; something the killed run left alive was holding it.

## Cause

`kill -9` on the parent Bun process does not kill what it spawned (`kill-hits-one-pid-or-the-whole-tree`).
Whatever survived kept a handle on the fixture directory, and Windows' mandatory locking then
refused every later delete until that holder went away. The exact holder was never identified
because the directory was deleted before a handle-owner snapshot was taken — and Windows closes
a process's handles at exit, so "the dead process still holds it" is NOT a valid explanation
even though it is the intuitive one.

What made this expensive was not the lock but the diagnosis. The failure had the exact shape
of a documented mechanism, so it was classified instead of measured: the `icacls` code path was
verified REACHABLE and that was taken as proof it was REACHED. A preload that stubbed both
`icacls` runners and logged every invocation showed 22 failures and zero invocations — the
mechanism never ran.

## Workaround

Before any measurement a conclusion will depend on:

```bash
cd <checkout>
ls -d tests/.tmp-* 2>/dev/null        # fixture debris from a previous run? remove it
ps | grep bun                         # survivors from a killed run? kill them first
```

When a held-directory failure appears, take the handle-owner snapshot BEFORE deleting anything
(`handle.exe <path>`, `openfiles /query`, or Resource Monitor); once the directory is gone the
question cannot be answered.

And when a symptom matches a corpus case exactly: write the falsification condition into the
plan before implementing, and run it first. Here that was "stub the runner and count
invocations" — one two-minute probe against roughly three hours of planning built on the wrong
answer. A corpus match is a hypothesis with a good prior, not a diagnosis.

## Sources

- [lidge-jun/opencodex@8d04c8048](https://github.com/lidge-jun/opencodex/commit/8d04c8048)
- [lidge-jun/opencodex: 260905-windows-suite-stabilization/devlog/_plan/260905_windows_suite_stabilization/007_acl_defect_retracted.md](https://github.com/lidge-jun/opencodex/blob/codex/260905-windows-suite-stabilization/devlog/_plan/260905_windows_suite_stabilization/007_acl_defect_retracted.md)
