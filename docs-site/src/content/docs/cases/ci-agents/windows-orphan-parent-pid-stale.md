---
title: "A parent PID change watcher misses launcher death on Windows"
description: "A backend that treats a change in process.ppid as proof that its launcher died can keep running after the launcher exits. The PID can still be the original PID, so an unchanged value is not evidence the launcher is…"
fp: {"id":"windows-orphan-parent-pid-stale","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-stale-parent-pid","label":"windows stale parent pid"}],"fixes":[{"id":"workaround-parent-lifetime-channel","label":"parent lifetime channel"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/ecb8ddd305c5f55228c945c37012b77b3210c00d","label":"goat-si/goat@ecb8ddd305"},{"url":"https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.ts#L7-L22","label":"goat-si/goat: apps/server/src/launcherWatch.ts"},{"url":"https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.ts#L29-L42","label":"goat-si/goat: apps/server/src/launcherWatch.ts"},{"url":"https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.test.ts#L54-L64","label":"goat-si/goat: apps/server/src/launcherWatch.test.ts"}],"summary":"A backend that treats a change in process.ppid as proof that its launcher died can keep running after the launcher exits. The PID can still be the original PID, so an unchanged value is not evidence the launcher is…","fixAnchor":"workaround","src":"cases/windows/ci-agents/windows-orphan-parent-pid-stale.md","related":[]}
---

## Symptom

A backend that treats a change in `process.ppid` as proof that its launcher died
can keep running after the launcher exits. The PID can still be the original PID,
so an unchanged value is not evidence the launcher is alive.

OBSERVED in the cited source: GOAT's implementation states that its backend could
continue serving and retain its ownership lock after launcher loss, preventing a
replacement launch. It says Windows keeps the original parent ID after exit and
skips this watcher on Windows. Its Windows test simulates the platform and checks
that the watcher stays disabled; it does not launch or kill a real Windows parent.

## Repro

Historical, unverified experiment using Node on Windows and, for comparison, Linux.
In a new empty folder (for example `Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-ppid-" + [guid]::NewGuid().ToString("N"))))`) create `child.cjs`:

```js
const fs = require('node:fs');
const initial = process.ppid;
fs.writeFileSync('ready.txt', String(initial));
setTimeout(() => {
  fs.writeFileSync('result.txt', `initial=${initial} later=${process.ppid}\n`);
}, 5000);
```

Create `parent.cjs` beside it:

```js
const fs = require('node:fs');
const { spawn } = require('node:child_process');
for (const file of ['ready.txt', 'result.txt']) {
  if (fs.existsSync(file)) fs.unlinkSync(file);
}
const child = spawn(process.execPath, ['child.cjs'], {
  detached: true, stdio: 'ignore'
});
child.unref();
const timer = setInterval(() => {
  if (fs.existsSync('ready.txt')) {
    clearInterval(timer);
    console.log('parent exiting; pid=' + process.pid);
  }
}, 50);
```

Run `node parent.cjs`, wait for it to exit, then read `result.txt` after five
seconds. INFERRED from the implementation's comment: on Windows the two IDs
remain equal even though the parent has exited; on Linux they should differ after
reparenting. The initial ID should match the printed parent PID. Run in a normal
terminal without a surrounding job configured to kill the child with its parent.

## Cause

INFERRED from the source: a watcher that compares the current parent ID with the
startup value relies on orphan reparenting changing the reported ID. Windows does
not provide that signal through the same parent-ID behavior. PID reuse also means
that a bare numeric PID is not a durable identity.

## Workaround

Use a lifetime mechanism that actually reports launcher loss, such as an inherited
process handle waited on by the child, or a dedicated IPC channel whose closure is
interpreted as loss, with an explicit protocol for intended disconnects. A Job
Object with kill-on-close is an alternative when the desired policy is to terminate
the child with its owner. The cited GOAT change disables the parent-ID watcher on
Windows; it does not implement a replacement Windows watcher.

## Verification note

No Windows reproduction was run in this round. The cited Windows test mocks the
platform and parent PID; the sample above is a proposed standalone experiment,
not an observed run. POSIX reparenting may select a subreaper rather than PID 1.

## Sources

- [goat-si/goat@ecb8ddd305](https://github.com/goat-si/goat/commit/ecb8ddd305c5f55228c945c37012b77b3210c00d)
- [goat-si/goat: apps/server/src/launcherWatch.ts](https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.ts#L7-L22)
- [goat-si/goat: apps/server/src/launcherWatch.ts](https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.ts#L29-L42)
- [goat-si/goat: apps/server/src/launcherWatch.test.ts](https://github.com/goat-si/goat/blob/ecb8ddd305c5f55228c945c37012b77b3210c00d/apps/server/src/launcherWatch.test.ts#L54-L64)
