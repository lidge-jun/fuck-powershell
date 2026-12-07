---
title: "your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago"
description: "The write-temp-then-rename pattern — the standard way to publish a file without a torn read — throws on Windows for no reason you can reproduce:"
fp: {"id":"atomic-rename-loses-to-scanner","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-ebusy","label":"ebusy"},{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-mandatory-file-locking","label":"mandatory file locking"}],"fixes":[{"id":"workaround-bounded-rename-retry","label":"bounded rename retry"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/33","label":"lidge-jun/fuck-powershell#33"},{"url":"https://github.com/lidge-jun/opencodex/commit/c5c6644d7","label":"lidge-jun/opencodex@c5c6644d7"},{"url":"https://github.com/lidge-jun/opencodex/commit/fcc9e5022","label":"lidge-jun/opencodex@fcc9e5022"},{"url":"https://github.com/goat-si/goat/commit/40a1384379b654cac8211679fddbefe0c52fcf69","label":"goat-si/goat@40a1384379"},{"url":"https://github.com/goat-si/goat/blob/40a1384379b654cac8211679fddbefe0c52fcf69/packages/ssh/src/runtimeInstallScripts.ts#L53-L66","label":"goat-si/goat: packages/ssh/src/runtimeInstallScripts.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/49a023147efc7a58db578770239fec80a313bdd8","label":"lidge-jun/opencodex@49a023147e"},{"url":"https://github.com/lidge-jun/opencodex/blob/49a023147efc7a58db578770239fec80a313bdd8/src/lib/owner-directory.mjs#L74-L85","label":"lidge-jun/opencodex: src/lib/owner-directory.mjs"},{"url":"https://github.com/goat-si/goat/commit/ffa012e601ee8b5411e8002f541cc1e058a1ca7c","label":"goat-si/goat@ffa012e601"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/d271bab9f7e320d75275581dc20245e80bf22430","label":"lidge-ai/ima2-gen@d271bab9f7"},{"url":"https://github.com/goat-si/goat/commit/4b66ebee5675f38e097484cf6bec3dda93a91c8c","label":"goat-si/goat@4b66ebee56"},{"url":"https://github.com/goat-si/goat/commit/56e4fa107cf2a00032417e39cb2d36cbe061c3fd","label":"goat-si/goat@56e4fa107c"},{"url":"https://github.com/goat-si/goat/commit/79fa2654fb9a0236f68b7ada84d5f3d8bbc0b461","label":"goat-si/goat@79fa2654fb"},{"url":"https://github.com/goat-si/goat/commit/9494dbaff62e99f810259e154ceda612cf52e1ea","label":"goat-si/goat@9494dbaff6"},{"url":"https://github.com/goat-si/goat/commit/bd565bd1794f49f176ad137555faa46224716138","label":"goat-si/goat@bd565bd179"},{"url":"https://github.com/goat-si/goat/commit/eb0bfe46a940832e0cd89d962edaa6ca1bc144c5","label":"goat-si/goat@eb0bfe46a9"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/a4d9652b1be32f7800a53712f7ce95cef73d2a74","label":"lidge-ai/ima2-gen@a4d9652b1b"},{"url":"https://github.com/lidge-jun/opencodex/commit/21e58b09e100e884b6508d7e25d2275b4f773434","label":"lidge-jun/opencodex@21e58b09e1"},{"url":"https://github.com/lidge-jun/opencodex/commit/fcc9e50226184c4c69895e0fadb9ed7ef41617f7","label":"lidge-jun/opencodex@fcc9e50226"}],"summary":"The write-temp-then-rename pattern — the standard way to publish a file without a torn read — throws on Windows for no reason you can reproduce:","fixAnchor":"workaround","src":"cases/windows/env-paths/atomic-rename-loses-to-scanner.md","related":[{"id":"unlink-while-open-ebusy","category":"env-paths","title":"npm update fails with EBUSY because your server exited hours ago but its child process still holds the file","os":["windows"]},{"id":"async-child-holds-dir-after-stop","category":"env-paths","title":"rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory","os":["windows"]},{"id":"cwd-locked-cannot-unlink","category":"env-paths","title":"A test that chdir()s into a temp dir and deletes it cannot exist on Windows: the process's own cwd is locked","os":["windows"]},{"id":"killed-run-contaminates-next-run","category":"ci-agents","title":"kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree","os":["windows"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]}]}
---

## Symptom

The write-temp-then-rename pattern — the standard way to publish a file without
a torn read — throws on Windows for no reason you can reproduce:

```
Error: EPERM: operation not permitted, rename 'config.toml.tmp' -> 'config.toml'
```

Once a week. On one machine. Never on yours. Retrying by hand always works, which
is the tell.

The cost is not the failed write; it is that the file was not published while
your program believes the operation completed or failed cleanly. A journal entry
goes missing, a manifest keeps a stale value, a restore has nothing to restore.

## Repro

Deterministically, by holding the destination the way a scanner does:

```powershell
PS> "old" | Set-Content dest.txt
PS> "new" | Set-Content dest.txt.tmp
PS> $h = [IO.File]::Open("$PWD\dest.txt", 'Open', 'Read', 'None')   # no share mode
PS> node -e "require('fs').renameSync('dest.txt.tmp','dest.txt')"
Error: EPERM: operation not permitted, rename ...
PS> $h.Close()      # now it succeeds
```

In production nobody opens it explicitly. Defender, a backup agent, the search
indexer, or a cloud-sync client takes that handle for a few milliseconds after
you write the temp file, which is exactly when you rename.

## Cause

POSIX `rename(2)` is atomic and unconditional: it does not care who has the
destination open, because unlink semantics let the old inode live on for existing
holders.

Windows has no such escape. A handle on the destination opened without
`FILE_SHARE_DELETE` blocks the replace, and the failure surfaces as `EPERM`,
`EBUSY`, or `EACCES` depending on which layer refused. All three mean the same
thing here: someone else has it, briefly.

"Briefly" is the important word. These holds are transient by nature — a scanner
reads and closes — so the operation that failed will succeed a moment later. That
is what separates this from a genuine permission problem, and it is why a single
attempt is the wrong shape for a durable publish on Windows.

## Workaround

Retry the rename a bounded number of times, only on the transient codes, only on
Windows:

```js
const TRANSIENT = new Set(["EPERM", "EBUSY", "EACCES"]);

function renameAtomic(from, to) {
  const attempts = process.platform === "win32" ? 3 : 1;
  for (let i = 0; i < attempts; i++) {
    try { return renameSync(from, to); }
    catch (err) {
      const last = i === attempts - 1;
      if (last || !TRANSIENT.has(err.code)) throw err;
      sleepSync(25 * (i + 1));    // 25ms, then 50ms
    }
  }
}
```

Keep the bound small and honest. Two retries covers a scanner; a longer loop
turns a real permission error into a hang, and it stops being a fix and starts
being a guess.

Apply it at EVERY durable publish, not just the one that failed first. The
failure is a property of the platform, not of that call site, so a codebase with
one hardened writer and eight bare `renameSync` calls has one hardened writer and
eight latent bugs.

Be careful with directory moves. They have failure modes a file replace does not
have (a handle open anywhere inside the tree, the destination already existing),
and a retry only helps when the hold is transient. Two directory publishes do
retry: GOAT's Windows Git Bash runtime install reported `mv: cannot move
.staging-XXXX ... Permission denied` while publishing an extracted directory,
which its authors attribute to antivirus holding the new executable; the script
retries the move with a bound and first checks that the old destination is gone,
so `mv` cannot nest the staging folder inside it (goat 40a1384). OpenCodex
retries a staging-directory rename on EPERM and checks after each refusal whether
a competitor already published the destination (opencodex 49a0231; its test
injects EPERM rather than observing a scanner). Classify the error first, keep
the retry budget finite, and do not expect a retry to fix a permanent hold.

---

`unlink-while-open-ebusy` is the same mandatory-locking mechanism from the delete
side, where the holder is usually your own orphaned child. Here the holder is
someone else's process, it lets go on its own, and the fix is patience rather
than cleanup.

## Sources

- [lidge-jun/fuck-powershell#33](https://github.com/lidge-jun/fuck-powershell/issues/33)
- [lidge-jun/opencodex@c5c6644d7](https://github.com/lidge-jun/opencodex/commit/c5c6644d7)
- [lidge-jun/opencodex@fcc9e5022](https://github.com/lidge-jun/opencodex/commit/fcc9e5022)
- [goat-si/goat@40a1384379](https://github.com/goat-si/goat/commit/40a1384379b654cac8211679fddbefe0c52fcf69)
- [goat-si/goat: packages/ssh/src/runtimeInstallScripts.ts](https://github.com/goat-si/goat/blob/40a1384379b654cac8211679fddbefe0c52fcf69/packages/ssh/src/runtimeInstallScripts.ts#L53-L66)
- [lidge-jun/opencodex@49a023147e](https://github.com/lidge-jun/opencodex/commit/49a023147efc7a58db578770239fec80a313bdd8)
- [lidge-jun/opencodex: src/lib/owner-directory.mjs](https://github.com/lidge-jun/opencodex/blob/49a023147efc7a58db578770239fec80a313bdd8/src/lib/owner-directory.mjs#L74-L85)
- [goat-si/goat@ffa012e601](https://github.com/goat-si/goat/commit/ffa012e601ee8b5411e8002f541cc1e058a1ca7c)
- [lidge-ai/ima2-gen@d271bab9f7](https://github.com/lidge-ai/ima2-gen/commit/d271bab9f7e320d75275581dc20245e80bf22430)
- [goat-si/goat@4b66ebee56](https://github.com/goat-si/goat/commit/4b66ebee5675f38e097484cf6bec3dda93a91c8c)
- [goat-si/goat@56e4fa107c](https://github.com/goat-si/goat/commit/56e4fa107cf2a00032417e39cb2d36cbe061c3fd)
- [goat-si/goat@79fa2654fb](https://github.com/goat-si/goat/commit/79fa2654fb9a0236f68b7ada84d5f3d8bbc0b461)
- [goat-si/goat@9494dbaff6](https://github.com/goat-si/goat/commit/9494dbaff62e99f810259e154ceda612cf52e1ea)
- [goat-si/goat@bd565bd179](https://github.com/goat-si/goat/commit/bd565bd1794f49f176ad137555faa46224716138)
- [goat-si/goat@eb0bfe46a9](https://github.com/goat-si/goat/commit/eb0bfe46a940832e0cd89d962edaa6ca1bc144c5)
- [lidge-ai/ima2-gen@a4d9652b1b](https://github.com/lidge-ai/ima2-gen/commit/a4d9652b1be32f7800a53712f7ce95cef73d2a74)
- [lidge-jun/opencodex@21e58b09e1](https://github.com/lidge-jun/opencodex/commit/21e58b09e100e884b6508d7e25d2275b4f773434)
- [lidge-jun/opencodex@fcc9e50226](https://github.com/lidge-jun/opencodex/commit/fcc9e50226184c4c69895e0fadb9ed7ef41617f7)
