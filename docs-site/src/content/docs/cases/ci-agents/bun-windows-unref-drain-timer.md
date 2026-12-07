---
title: "An unreferenced Bun timer can leave a Windows drain waiting until the CI job times out"
description: "OBSERVED: OpenCodex commit 797dec1a reports that an unreferenced timeout did not wake a pending stream read on Bun for Windows; the silent inspection drain hung CI until its 20-minute job cancellation. In another…"
fp: {"id":"bun-windows-unref-drain-timer","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-test-timeout","label":"test timeout"}],"mechanisms":[{"id":"mechanism-bun-windows-unref-drain","label":"bun windows unref drain"}],"fixes":[{"id":"workaround-ref-drain-timer","label":"ref drain timer"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/bb4c4a4f296655fc1112bc402115730e95726e72","label":"lidge-jun/opencodex@bb4c4a4f29"},{"url":"https://github.com/lidge-jun/opencodex/blob/bb4c4a4f296655fc1112bc402115730e95726e72/src/adapters/cursor/native-exec-shell.ts#L334-L351","label":"lidge-jun/opencodex: src/adapters/cursor/native-exec-shell.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/1ed2d7048ef180c1c5841e7ffeef0674215e9596","label":"lidge-jun/opencodex@1ed2d7048e"},{"url":"https://github.com/lidge-jun/opencodex/blob/1ed2d7048ef180c1c5841e7ffeef0674215e9596/src/adapters/cursor/native-exec-shell.ts#L334-L353","label":"lidge-jun/opencodex: src/adapters/cursor/native-exec-shell.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/797dec1a554580baa6f8061e56f3e1d2c680db6e","label":"lidge-jun/opencodex@797dec1a55"},{"url":"https://github.com/lidge-jun/opencodex/blob/797dec1a554580baa6f8061e56f3e1d2c680db6e/src/server/relay.ts#L848-L870","label":"lidge-jun/opencodex: src/server/relay.ts"}],"summary":"OBSERVED: OpenCodex commit 797dec1a reports that an unreferenced timeout did not wake a pending stream read on Bun for Windows; the silent inspection drain hung CI until its 20-minute job cancellation. In another…","fixAnchor":"workaround","src":"cases/windows/ci-agents/bun-windows-unref-drain-timer.md","related":[{"id":"windows-af-unix-missed-close","category":"streams","title":"A pending Windows Unix socket read can miss a peer close","os":["windows"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"aside-sync-resources-outlive-isolate-file","category":"ci-agents","title":"A stale Aside sync timer and socket outlive their test file in a shared Bun isolate","os":["windows"]}]}
---

## Symptom

OBSERVED: OpenCodex commit 797dec1a reports that an unreferenced timeout did not wake a pending stream read on Bun for Windows; the silent inspection drain hung CI until its 20-minute job cancellation. In another shutdown drain, commit 1ed2d704 reports tests passed but the isolate process never exited; its explanation identifies an unreferenced kill-grace timer. Commit bb4c4a4f describes a Windows suite hanging until the runner timeout in the same shell-drain path.

The sources report these incidents and their authors' diagnosis, but do not establish a Bun version or an independently isolated runtime defect. They do not establish that every unreferenced timer hangs.

## Repro

The incidents above were observed in Windows CI; this standalone sketch is INFERRED and has not been verified on the affected runtime. Save it as `drain.js` and run `bun drain.js` on Windows, then repeat with `unref()` removed. Run each under an external watchdog, since the affected outcome can hang. Record the Bun version and process exit as well as the output.

```js
const reader = new ReadableStream({ start() {} }).getReader();
const timer = setTimeout(() => {
  console.log("deadline fired");
  void reader.cancel();
}, 1000);
timer.unref(); // remove for the control
console.log("waiting for silent stream");
await reader.read();
console.log("drain ended");
```

The referenced control should fire the deadline and settle the read. An unreferenced timer does not itself keep the event loop alive, so early process exit is also possible; the exact handle and test-isolate state behind the reported hang is not captured in this sketch. Failure to reproduce it does not disprove the CI incident.

## Cause

INFERRED from the commit messages and changes: the drain relies on a timeout as its completion path while waiting for a child close or a silent stream. The authors report that in their Bun/Windows shutdown state the unreferenced timer did not run, leaving the pending drain unresolved. An awaited promise alone is not a reliable timer reference. The commits do not trace the underlying event-loop implementation or establish whether this behavior occurs on other platforms.

## Workaround

Keep a deadline referenced when an active operation depends on it, and clear it when the operation finishes early. OpenCodex removed `unref` from both its kill-grace and post-cancel inspection timers; the former clears the timer when the shell closes and the latter cancels the reader when the deadline fires. Keep the deadline bounded so it cannot hold a healthy process open indefinitely. This addresses a completion timer that did not fire, whereas `test-budget-sized-from-local-timing` concerns a deadline that was too short for slow hosted work.

## Verification note

The hangs were observed in OpenCodex's Windows CI and are reported in the cited commits; no pre-fix CI log is linked here, and the standalone sketch has not been run on Windows. Bun versions are not recorded in the commits.

## Sources

- [lidge-jun/opencodex@bb4c4a4f29](https://github.com/lidge-jun/opencodex/commit/bb4c4a4f296655fc1112bc402115730e95726e72)
- [lidge-jun/opencodex: src/adapters/cursor/native-exec-shell.ts](https://github.com/lidge-jun/opencodex/blob/bb4c4a4f296655fc1112bc402115730e95726e72/src/adapters/cursor/native-exec-shell.ts#L334-L351)
- [lidge-jun/opencodex@1ed2d7048e](https://github.com/lidge-jun/opencodex/commit/1ed2d7048ef180c1c5841e7ffeef0674215e9596)
- [lidge-jun/opencodex: src/adapters/cursor/native-exec-shell.ts](https://github.com/lidge-jun/opencodex/blob/1ed2d7048ef180c1c5841e7ffeef0674215e9596/src/adapters/cursor/native-exec-shell.ts#L334-L353)
- [lidge-jun/opencodex@797dec1a55](https://github.com/lidge-jun/opencodex/commit/797dec1a554580baa6f8061e56f3e1d2c680db6e)
- [lidge-jun/opencodex: src/server/relay.ts](https://github.com/lidge-jun/opencodex/blob/797dec1a554580baa6f8061e56f3e1d2c680db6e/src/server/relay.ts#L848-L870)
