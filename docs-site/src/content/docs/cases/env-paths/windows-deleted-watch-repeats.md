---
title: "A Windows directory watch can keep reporting removals after the directory disappears"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "windows deleted watch repeats"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#deleted-directory-watch-repeats">deleted-directory-watch-repeats</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">deleted directory watch repeats</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">close deleted directory watch</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/20e59503b066e2cb1342235299cb971875042ced>
- <https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/headWatchers.ts#L37-L57>
- <https://github.com/goat-si/goat/blob/20e59503b066e2cb1342235299cb971875042ced/apps/server/src/vcs/VcsStatusBroadcaster.watch.test.ts#L271-L315>
- <https://nodejs.org/api/fs.html#fswatchfilename-options-listener>
