---
title: "npm update fails with EBUSY because your server exited hours ago but its child process still holds the file"
description: "A routine operation on a directory fails, and the error blames the filesystem for something you did not do:"
fp: {"id":"unlink-while-open-ebusy","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-ebusy","label":"ebusy"},{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-mandatory-file-locking","label":"mandatory file locking"}],"fixes":[{"id":"workaround-kill-process-tree","label":"kill process tree"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/26","label":"lidge-jun/fuck-powershell#26"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/19c7335b2","label":"lidge-jun/ima2-gen@19c7335b2"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/513eab41e","label":"lidge-jun/ima2-gen@513eab41e"},{"url":"https://github.com/lidge-jun/opencodex/actions/runs/35816090505","label":"github.com/lidge-jun/opencodex/actions/runs/35816090505"},{"url":"https://github.com/lidge-jun/opencodex/pull/5634","label":"lidge-jun/opencodex#5634"},{"url":"https://github.com/goat-si/goat/commit/0844ac9e26ce5dd4f87b0280f68563772596d59c","label":"goat-si/goat@0844ac9e26"},{"url":"https://github.com/goat-si/goat/commit/41a8239849d7e6523c08edb363efdeccfb150be5","label":"goat-si/goat@41a8239849"},{"url":"https://github.com/goat-si/goat/commit/45f5ca03f6139e52965f132b9ce5d0324495dd6a","label":"goat-si/goat@45f5ca03f6"},{"url":"https://github.com/goat-si/goat/commit/a917a4c88b3fc0b7580f62f549528ece528634f8","label":"goat-si/goat@a917a4c88b"},{"url":"https://github.com/lidge-jun/opencodex/commit/000abfce0f2a56057fc036cd4e87b411c445d4fa","label":"lidge-jun/opencodex@000abfce0f"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/043480c4686595f6c8dc2ed2f7f5ea5117833f70","label":"LilMGenius/show-me-the-env@043480c468"}],"summary":"A routine operation on a directory fails, and the error blames the filesystem for something you did not do:","fixAnchor":"workaround","src":"cases/windows/env-paths/unlink-while-open-ebusy.md","related":[{"id":"async-child-holds-dir-after-stop","category":"env-paths","title":"rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory","os":["windows"]},{"id":"atomic-rename-loses-to-scanner","category":"env-paths","title":"your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago","os":["windows"]},{"id":"cwd-locked-cannot-unlink","category":"env-paths","title":"A test that chdir()s into a temp dir and deletes it cannot exist on Windows: the process's own cwd is locked","os":["windows"]},{"id":"killed-run-contaminates-next-run","category":"ci-agents","title":"kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree","os":["windows"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]}]}
---

## Symptom

A routine operation on a directory fails, and the error blames the filesystem for
something you did not do:

```
npm error code EBUSY
npm error syscall rename
npm error EBUSY: resource busy or locked
```

Deleting a build directory, replacing a binary, updating a global package,
cleaning a temp folder — all of them hit it. Rebooting fixes it, which tells you
it is a lock and tells you nothing about whose.

The usual culprit is a process you believe is dead. You pressed Ctrl+C on the
parent; the parent exited; a child it spawned is still running and still has the
file open.

## Repro

```powershell
PS> $f = [IO.File]::Open("$PWD\held.txt", 'Create', 'Write', 'None')
PS> Remove-Item held.txt
Remove-Item : The process cannot access the file 'held.txt' because it is being used by another process.
PS> $f.Close()          # now it deletes
```

On Linux or macOS the same sequence succeeds: the directory entry disappears
immediately and the bytes stay alive for the holder until it closes.

To find the holder:

```powershell
PS> Get-Process | Where-Object { $_.Modules.FileName -like "*held*" }
# or, for handles rather than modules, Sysinternals handle.exe -a held.txt
```

## Cause

POSIX unlink removes a name, not a file. The inode survives until the last
descriptor closes, so a running process never blocks a delete or a rename.

Windows file locking is MANDATORY, not advisory. A handle opened without
`FILE_SHARE_DELETE` — which is the default in every high-level runtime API,
including Node's `fs.open` and .NET's `File.Open` — makes the OS refuse deletes
and renames for as long as that handle lives. The refusal comes back as `EBUSY`
for a rename and `EPERM` for an unlink, neither of which names the holder.

Two things make it worse than a plain "close your files" problem:

1. A signal handler that calls `process.exit()` synchronously does not give
   sockets, database handles, or child processes time to close. The parent
   vanishes; the handles do not.
2. Windows has no process groups in the POSIX sense, so killing a parent does not
   kill what it spawned. `Ctrl+C` reaches the console group; a detached child does
   not get it, and an orphaned grandchild never does.

That second point is why the lock outlives everything you can see in a task list
you skim.

## Workaround

Make shutdown release handles before the process leaves, and kill the whole tree:

```js
const GRACE_MS = 3000;
for (const sig of ["SIGINT", "SIGTERM", ...(isWin ? ["SIGBREAK"] : ["SIGHUP"])]) {
  process.on(sig, async () => {
    const force = setTimeout(() => process.exit(0), GRACE_MS).unref?.();
    await server.close();          // drain connections
    await db.close();              // release the sqlite handle
    killProcessTree(child.pid);    // taskkill /PID <pid> /T /F on Windows
    process.exit(0);
  });
}
```

`SIGBREAK` matters: Ctrl+Break is a distinct signal on Windows, and a handler
registered only for `SIGINT` leaves the server orphaned when a user presses it.

When you must delete a path that something may hold, retry with backoff rather
than failing on the first `EBUSY` — antivirus and the search indexer take
transient handles on files you just wrote, and those clear on their own within a
second or two.

---

This is the file-lifetime half of the Windows process model.
`startup-artifact-is-not-a-process` is the liveness half: no supervisor owns your
process. Here, no unlink semantics free your file.

## 2026-09-23 first-party CI occurrence

OpenCodex's `tests/claude-integration/claude-native-affinity.test.ts` routed
through a policy path that opened a process-lifetime SQLite index
(`routing-history.sqlite`) under the temporary home. The fixture released its
other lease but left the index open; Windows refused to remove the home with
`EBUSY`. The same failure appeared on two CI runs, so this was a leaked handle
rather than a transient antivirus lock. The fix closes the index and clears its
cache in `afterEach` before cleanup (OpenCodex PR #5634).

## Sources

- [lidge-jun/fuck-powershell#26](https://github.com/lidge-jun/fuck-powershell/issues/26)
- [lidge-jun/ima2-gen@19c7335b2](https://github.com/lidge-jun/ima2-gen/commit/19c7335b2)
- [lidge-jun/ima2-gen@513eab41e](https://github.com/lidge-jun/ima2-gen/commit/513eab41e)
- [github.com/lidge-jun/opencodex/actions/runs/35816090505](https://github.com/lidge-jun/opencodex/actions/runs/35816090505)
- [lidge-jun/opencodex#5634](https://github.com/lidge-jun/opencodex/pull/5634)
- [goat-si/goat@0844ac9e26](https://github.com/goat-si/goat/commit/0844ac9e26ce5dd4f87b0280f68563772596d59c)
- [goat-si/goat@41a8239849](https://github.com/goat-si/goat/commit/41a8239849d7e6523c08edb363efdeccfb150be5)
- [goat-si/goat@45f5ca03f6](https://github.com/goat-si/goat/commit/45f5ca03f6139e52965f132b9ce5d0324495dd6a)
- [goat-si/goat@a917a4c88b](https://github.com/goat-si/goat/commit/a917a4c88b3fc0b7580f62f549528ece528634f8)
- [lidge-jun/opencodex@000abfce0f](https://github.com/lidge-jun/opencodex/commit/000abfce0f2a56057fc036cd4e87b411c445d4fa)
- [LilMGenius/show-me-the-env@043480c468](https://github.com/LilMGenius/show-me-the-env/commit/043480c4686595f6c8dc2ed2f7f5ea5117833f70)
