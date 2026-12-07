---
title: "a Windows ancestor watcher can reconcile forever when its own save changes a child directory"
description: "An observer watches parents of a target to detect ancestor replacement. Its reconciliation writes metadata inside an ancestor. A change notification for that ancestor can cause another reconciliation and another…"
fp: {"id":"ancestor-watch-child-churn","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-ancestor-watch-child-churn","label":"ancestor watch child churn"}],"fixes":[{"id":"workaround-classify-ancestor-watch-events","label":"classify ancestor watch events"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/eea1454782be464848b66e8a9483c453c2189a97","label":"lidge-jun/opencodex@eea1454782"},{"url":"https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L43-L59","label":"lidge-jun/opencodex: src/local-credentials/inventory.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L128-L156","label":"lidge-jun/opencodex: src/local-credentials/inventory.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L344-L367","label":"lidge-jun/opencodex: src/local-credentials/inventory.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/tests/config/local-credential-generation.test.ts#L349-L382","label":"lidge-jun/opencodex: tests/config/local-credential-generation.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/tests/config/local-credential-generation.test.ts#L494-L505","label":"lidge-jun/opencodex: tests/config/local-credential-generation.test.ts"},{"url":"https://nodejs.org/api/fs.html#fswatchfilename-options-listener","label":"nodejs.org/api/fs.html#fswatchfilename-options-listener"}],"summary":"An observer watches parents of a target to detect ancestor replacement. Its reconciliation writes metadata inside an ancestor. A change notification for that ancestor can cause another reconciliation and another…","fixAnchor":"workaround","src":"cases/windows/env-paths/ancestor-watch-child-churn.md","related":[]}
---

## Symptom

An observer watches parents of a target to detect ancestor replacement. Its
reconciliation writes metadata inside an ancestor. A change notification for
that ancestor can cause another reconciliation and another metadata save,
creating a feedback loop without any new change to the target.

OBSERVED in the source: OpenCodex describes the Windows ancestor directory
entry as reporting "change" when a child is added or removed, and says the
observer's own save would re-arm reconciliation forever. The added test checks
that repeated same-identity ancestor changes are ignored and structural renames
still reconcile; another test creates and removes unrelated children. These are
source and test statements, not a measured loop count or a recorded CI failure.

## Repro

INFERRED standalone probe, using Node on Windows. Save as `probe.cjs` and run
`node probe.cjs`. It watches the parent, then creates and removes a file inside
the child; each reported child `change` schedules the next create or delete.
The cap and timeout stop the probe even if the loop continues. A local filesystem
and watcher implementation that reports these parent events are needed.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ancestor-watch-'));
const child = path.join(root, 'child');
const file = path.join(child, 'state');
fs.mkdirSync(child);
let writes = 0;
let pending = false;
const watcher = fs.watch(root, (event, name) => {
  console.log('parent event:', event, String(name));
  if (event !== 'change' || String(name).toLowerCase() !== 'child' || pending || writes >= 10) return;
  pending = true;
  setTimeout(() => {
    pending = false;
    if (++writes % 2) fs.unlinkSync(file);
    else fs.writeFileSync(file, 'state');
    console.log('reconcile writes:', writes);
  }, 100);
});
fs.writeFileSync(file, 'initial');
setTimeout(() => { watcher.close(); console.log('probe stopped; files at', root); }, 5000);
```

Multiple `reconcile writes` after the single initial write would demonstrate the
feedback. No events or an early stop does not disprove it: notification delivery,
coalescing and filesystem behavior vary. The temporary directory remains for
inspection and can be removed afterwards.

## Cause

The watcher is installed on the parent of an ancestor, with the ancestor name
as a filter. The project's source says Windows reports a `change` on that entry
when its child list changes. Treating that notification as proof of ancestor
replacement conflates a directory metadata tick with a structural change. If
reconciliation itself adds or removes a child, it can feed its own watcher.
The feedback is INFERRED from the source's described event path; the standalone
probe above has not been run on Windows here.

## Workaround

Classify direct targets separately from ancestor-only entries. The OpenCodex
fix records ancestor directory identity at installation; on an ancestor `change`
it ignores the event only if the entry is still the same real directory. It
reconciles structural events and unverifiable or changed identities, and keeps
all events on direct targets. Missing names fail closed. It also accounts for
case-insensitive names and 8.3 aliases; use the filesystem's actual naming and
identity semantics when adapting this approach. If an entire directory listing
is a target, do not suppress its child-list changes as ancestor noise.

## Verification note

The commit's comments and added tests describe the Windows behavior and the
fix, but do not record a pre-fix Windows run or a standalone probe result. The
repro is a hypothesis to verify on the intended Windows filesystem and runtime.

## Sources

- [lidge-jun/opencodex@eea1454782](https://github.com/lidge-jun/opencodex/commit/eea1454782be464848b66e8a9483c453c2189a97)
- [lidge-jun/opencodex: src/local-credentials/inventory.ts](https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L43-L59)
- [lidge-jun/opencodex: src/local-credentials/inventory.ts](https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L128-L156)
- [lidge-jun/opencodex: src/local-credentials/inventory.ts](https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/src/local-credentials/inventory.ts#L344-L367)
- [lidge-jun/opencodex: tests/config/local-credential-generation.test.ts](https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/tests/config/local-credential-generation.test.ts#L349-L382)
- [lidge-jun/opencodex: tests/config/local-credential-generation.test.ts](https://github.com/lidge-jun/opencodex/blob/eea1454782be464848b66e8a9483c453c2189a97/tests/config/local-credential-generation.test.ts#L494-L505)
- [nodejs.org/api/fs.html#fswatchfilename-options-listener](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)
