---
title: "A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default"
description: "A cache test wants to prove two things: a burst of calls inside the TTL does NOT read the backing file, and an explicit invalidation DOES read it on the next call. It observes the read through the filesystem — pin atime…"
fp: {"id":"ntfs-atime-disabled-by-default","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-vacuous-pass","label":"vacuous pass"},{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-ntfs-last-access-disabled","label":"ntfs last access disabled"}],"fixes":[{"id":"workaround-spy-the-syscall-not-the-metadata","label":"spy the syscall not the metadata"}],"unsafe":[{"id":"workaround-enable-last-access-on-runner","label":"enable last access on runner"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33929916059","label":"github.com/lidge-jun/opencodex/actions/runs/33929916059"},{"url":"https://github.com/lidge-jun/opencodex/pull/3555","label":"lidge-jun/opencodex#3555"},{"url":"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-behavior","label":"learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-behavior"}],"summary":"A cache test wants to prove two things: a burst of calls inside the TTL does NOT read the backing file, and an explicit invalidation DOES read it on the next call. It observes the read through the filesystem — pin atime…","fixAnchor":"workaround","src":"cases/windows/env-paths/ntfs-atime-disabled-by-default.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]},{"id":"windows-socket-reset-discards-replies","category":"streams","title":"Closing a Windows Unix socket with unread input can discard replies","os":["windows"]}]}
---

## Symptom

A cache test wants to prove two things: a burst of calls inside the TTL does NOT read the
backing file, and an explicit invalidation DOES read it on the next call. It observes the read
through the filesystem — pin `atime` sixty seconds into the past, call the code, check whether
`atime` moved:

```ts
function markStoreUnread() { utimesSync(path, new Date(Date.now() - 60_000), statSync(path).mtime); }
function storeWasRead()    { return statSync(path).atimeMs > Date.now() - 30_000; }
```

On Linux and macOS this is a clean, stub-free observation and all seven cases pass. On
`windows-latest` the three cases that assert "was read" fail:

```
(fail) removing an account invalidates immediately, not after the TTL
  expect(storeWasRead()).toBe(true)   Expected: true   Received: false
```

and the one case that asserts "was NOT read" passes — but it would also pass if the cache
were broken and the file were read twenty-five times. That is the worse half of the symptom: a
green test that cannot go red.

## Repro

```bash
PS> fsutil behavior query DisableLastAccess
DisableLastAccess = 3  (System Managed, Last Access Time Updates DISABLED)
```

```ts
// bun --eval, on windows-latest
const p = join(mkdtempSync(join(tmpdir(), "atime-")), "auth.json");
writeFileSync(p, "{}");
utimesSync(p, new Date(Date.now() - 60_000), statSync(p).mtime);
const before = statSync(p).atimeMs;
readFileSync(p, "utf-8");
const after = statSync(p).atimeMs;
console.log({ before, after, moved: after > before });
// → { before: 1788564769875, after: 1788564769875, moved: false }
```

## Cause

NTFS has not updated last-access time on ordinary reads since Windows Vista/7 on client SKUs
(`NtfsDisableLastAccessUpdate = 1`). Windows 10 1803+ and Server 2019+ replaced the boolean
with a "system managed" mode (values 2/3): updates are enabled only on small volumes (< 128 GB)
and, even then, coalesced to at most one update per hour. The hosted runner's volume reports
`3` — managed, disabled. So `readFileSync` completes, the bytes are returned, and the
metadata the test is watching does not change.

The observation was never wrong about what it measured; it measured the wrong thing. atime is
a *side effect* of a read on filesystems that choose to record it, not evidence of the read.

## Workaround

Observe the syscall, not the metadata. A pass-through spy on `readFileSync` filtered to the
one path that matters sees every read on every platform and changes nothing about how the
code under test behaves:

```ts
let readSpy: ReturnType<typeof spyOn> | undefined;
beforeEach(() => { readSpy = spyOn(fs, "readFileSync"); });   // no mockImplementation
afterEach(() => { readSpy?.mockRestore(); });

function authReadCount() {
  const target = join(home, "auth.json");
  return (readSpy?.mock.calls ?? []).filter(([p]) => String(p) === target).length;
}
function markStoreUnread() { before = authReadCount(); }
function storeWasRead()    { return authReadCount() > before; }
```

The exact-path filter matters: the store module also reads lock files, refresh-intent files,
and a raw peek path, and none of them can satisfy the cache under test.

Prove the new observer with an ablation, not by reading: disable the cache-hit branch and the
"burst shares one read" case must go red. Here it did (Expected false, Received true) — which
the atime version could not do on Windows even with the cache removed.

Turning last-access updates on for the runner (`fsutil behavior set DisableLastAccess 0`) is
the unsafe fix: it needs elevation, it does not survive a fresh runner image, and it still
leaves the test asserting on a filesystem policy instead of on the read.

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/33929916059](https://github.com/lidge-jun/opencodex/actions/runs/33929916059)
- [lidge-jun/opencodex#3555](https://github.com/lidge-jun/opencodex/pull/3555)
- [learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-behavior](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-behavior)
