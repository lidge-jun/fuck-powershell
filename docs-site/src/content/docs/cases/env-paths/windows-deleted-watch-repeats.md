---
title: "A Windows directory watch can keep reporting removals after the directory disappears"
description: "OBSERVED: GOAT's commit says removing a worktree on Windows could spin its server until it hung. Its watch code says Windows can keep reporting removals after the watched directory is gone. The accompanying test uses a…"
fp: {"id":"windows-deleted-watch-repeats","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-deleted-directory-watch-repeats","label":"deleted directory watch repeats"}],"fixes":[{"id":"workaround-close-deleted-directory-watch","label":"close deleted directory watch"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/20e59503b066e2cb1342235299cb971875042ced","label":"goat-si/goat@20e59503b0"},{"url":"https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/headWatchers.ts#L37-L57","label":"goat-si/goat: apps/server/src/vcs/headWatchers.ts"},{"url":"https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/VcsStatusBroadcaster.watch.test.ts#L271-L315","label":"goat-si/goat: apps/server/src/vcs/VcsStatusBroadcaster.watch.test.ts"},{"url":"https://nodejs.org/api/fs.html#fswatchfilename-options-listener","label":"nodejs.org/api/fs.html#fswatchfilename-options-listener"}],"summary":"OBSERVED: GOAT's commit says removing a worktree on Windows could spin its server until it hung. Its watch code says Windows can keep reporting removals after the watched directory is gone. The accompanying test uses a…","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-deleted-watch-repeats.md","related":[]}
---

## Symptom

OBSERVED: GOAT's commit says removing a worktree on Windows could spin its server until it hung. Its watch code says Windows can keep reporting removals after the watched directory is gone. The accompanying test uses a simulated watcher and injects a removal; it verifies closure but does not itself demonstrate repeated Windows notifications.

## Repro

INFERRED probe: save the following as `watch.cjs` and run `node watch.cjs` on Windows with Node. The probe watches a fresh directory, removes it, counts notifications and closes after five seconds. Event delivery depends on runtime and filesystem; this probe may not reproduce the reported repetition.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-probe-'));
let count = 0;
const watcher = fs.watch(dir, (event, name) => {
  console.log(++count, event, name, 'exists:', fs.existsSync(dir));
});
watcher.on('error', error => console.log('watch error:', error.message));
setTimeout(() => fs.rmSync(dir, { recursive: true, force: true }), 500);
setTimeout(() => { watcher.close(); console.log('events:', count); }, 5500);
```

## Cause

The source reports that the watcher can continue emitting removal events after its directory disappears. INFERRED: a consumer that continues processing these notifications without ending the watch can repeatedly do unnecessary work. This is distinct from a watcher triggering itself by changing an existing ancestor's child list.

## Workaround

On a removal notification, check whether the watched directory itself still exists; if it is gone, close the watch and update the dependent state. Do not close merely because an ordinary child such as `HEAD.lock` was removed. Account for races if the same path can be recreated.

## Verification note

The commit and test supply the reported incident and simulated behavior. The standalone Node probe has not been run on Windows; repetition is not guaranteed for every filesystem or watcher.

## Sources

- [goat-si/goat@20e59503b0](https://github.com/goat-si/goat/commit/20e59503b066e2cb1342235299cb971875042ced)
- [goat-si/goat: apps/server/src/vcs/headWatchers.ts](https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/headWatchers.ts#L37-L57)
- [goat-si/goat: apps/server/src/vcs/VcsStatusBroadcaster.watch.test.ts](https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/VcsStatusBroadcaster.watch.test.ts#L271-L315)
- [nodejs.org/api/fs.html#fswatchfilename-options-listener](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)
