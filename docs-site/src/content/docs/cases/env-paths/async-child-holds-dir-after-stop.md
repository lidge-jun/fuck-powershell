---
title: "rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory"
description: "A test suite that starts a server, stops it with await server.stop(true), and then removes its scratch home fails in the teardown, not in the test:"
fp: {"id":"async-child-holds-dir-after-stop","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-node","label":"node"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"},{"id":"error-ebusy","label":"ebusy"}],"mechanisms":[{"id":"mechanism-mandatory-file-locking","label":"mandatory file locking"},{"id":"mechanism-unowned-child-lifetime","label":"unowned child lifetime"}],"fixes":[{"id":"workaround-shutdown-owns-children","label":"shutdown owns children"},{"id":"workaround-retry-transient-remove","label":"retry transient remove"}],"unsafe":[{"id":"workaround-retry-transient-remove","label":"retry transient remove"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33590540220","label":"github.com/lidge-jun/opencodex/actions/runs/33590540220"},{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33290817128","label":"github.com/lidge-jun/opencodex/actions/runs/33290817128"},{"url":"https://github.com/lidge-jun/opencodex/commit/e5d588669","label":"lidge-jun/opencodex@e5d588669"},{"url":"https://github.com/goat-si/goat/commit/895354e9fbf5be90cda4fdcd710dac96496181c4","label":"goat-si/goat@895354e9fb"},{"url":"https://github.com/goat-si/goat/commit/9af5139f5974281a59f5cd62c11d918d62126313","label":"goat-si/goat@9af5139f59"}],"summary":"A test suite that starts a server, stops it with await server.stop(true), and then removes its scratch home fails in the teardown, not in the test:","fixAnchor":"workaround","src":"cases/windows/env-paths/async-child-holds-dir-after-stop.md","related":[{"id":"killed-run-contaminates-next-run","category":"ci-agents","title":"kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree","os":["windows"]},{"id":"unlink-while-open-ebusy","category":"env-paths","title":"npm update fails with EBUSY because your server exited hours ago but its child process still holds the file","os":["windows"]},{"id":"atomic-rename-loses-to-scanner","category":"env-paths","title":"your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago","os":["windows"]},{"id":"cwd-locked-cannot-unlink","category":"env-paths","title":"A test that chdir()s into a temp dir and deletes it cannot exist on Windows: the process's own cwd is locked","os":["windows"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

A test suite that starts a server, stops it with `await server.stop(true)`, and then removes its
scratch home fails in the teardown, not in the test:

```
error: EPERM: operation not permitted, rm 'D:\a\opencodex\opencodex\tests\.tmp-codex-accounts-test'
error: EBUSY: resource busy or locked, rm 'C:\Users\RUNNER~1\AppData\Local\Temp\ocx-api-usage-esM6Go'
```

Four Windows CI shards went red on every branch, including the released `main`, for three days.
Linux and macOS stayed green on the same commits. Individual test bodies passed; the
`afterEach` hook failed, and when the hook shared one fixed directory across cases, the first
failure poisoned every later case in the file (49 of 49 errors in one file, 377 in another were
hooks, not assertions).

## Repro

```js
// child.mjs — any child that touches the directory and outlives its parent's "done"
import { spawn } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";

mkdirSync("scratch", { recursive: true });
// icacls holds the directory handle for the duration of the ACL rewrite
spawn("icacls.exe", ["scratch", "/inheritance:r", "/grant:r", "*S-1-5-32-544:(OI)(CI)F"], { stdio: "ignore" });
// "shutdown" that forgot about the child
rmSync("scratch", { recursive: true, force: true });
// → EPERM on Windows; silently fine on Linux/macOS
```

```powershell
PS> node child.mjs
node:fs:...  Error: EPERM: operation not permitted, rm 'scratch'
```

## Cause

Two Windows facts combine:

1. File locking is mandatory. A handle opened without `FILE_SHARE_DELETE` — which is what every
   ordinary process, including `icacls.exe`, holds while it works on a directory — makes the
   kernel refuse `unlink` (`EPERM`) and `rename` (`EBUSY`) until the handle closes. POSIX only
   removes the name; the data lives until the last descriptor goes away, so the same code never
   notices there.
2. Nothing ties a child's lifetime to its parent's notion of "finished". A `spawn` whose promise
   is dropped keeps running. `server.stop()` awaited listeners, background jobs and lifecycle
   hooks — everything the server started on purpose — but not the ACL flight a config read
   kicked off as an optimisation (`hardenConfigDir()` → `hardenSecretDirAsync()`, unawaited,
   introduced to stop the event loop from blocking on a slow `icacls`).

The regression was invisible on the machines developers use, and the CI signal was gated behind
`workflow_dispatch`, so it was attributed to "the hosted runner" for three days. It was the
product: the same suites had passed on the same `windows-latest` image before the async change.

## Workaround

The shutdown contract has to own every child the process started. Scope the flight to the
directory it works on and await it where you await everything else:

```ts
// paths.ts
const flights = new Map<string, Promise<void>>();
export async function flushConfigDirHardening(dir: string): Promise<void> {
  const flight = flights.get(dir);
  if (flight) await flight;
}

// server.ts
const configDir = getConfigDir();            // capture BEFORE the flight starts
server.stop = async () => {
  await closeListeners();
  await backgroundLifecycle.release();
  await flushConfigDirHardening(configDir);  // now rm after stop() is safe
};
```

Prove it with a test that holds the child on a promise and asserts `stop()` stays pending until
the promise resolves; drive it red once by commenting the await out.

Retrying `rmSync` on `EPERM`/`EBUSY` (50 × 50 ms) is a legitimate belt-and-braces for antivirus
and search-indexer handles, and this repo keeps one for fixtures. It is an unsafe *primary* fix
here: it hides the unowned child, the retry budget is a guess, and in production the same
child would still be holding a directory the uninstaller or a home move is about to touch.

---

This is the "who owns the child" half of the file-lifetime story. `unlink-while-open-ebusy`
is the "who owns the file" half; `kill-hits-one-pid-or-the-whole-tree` is what happens when the
parent leaves without either.

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/33590540220](https://github.com/lidge-jun/opencodex/actions/runs/33590540220)
- [github.com/lidge-jun/opencodex/actions/runs/33290817128](https://github.com/lidge-jun/opencodex/actions/runs/33290817128)
- [lidge-jun/opencodex@e5d588669](https://github.com/lidge-jun/opencodex/commit/e5d588669)
- [goat-si/goat@895354e9fb](https://github.com/goat-si/goat/commit/895354e9fbf5be90cda4fdcd710dac96496181c4)
- [goat-si/goat@9af5139f59](https://github.com/goat-si/goat/commit/9af5139f5974281a59f5cd62c11d918d62126313)
