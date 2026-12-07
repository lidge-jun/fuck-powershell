---
title: "a failed node-pty ConPTY connection can corrupt the host heap during cleanup"
description: "OBSERVED in GOAT's first commit message: after a ConPTY connection failed, the server child died with STATUSHEAPCORRUPTION (0xC0000374) and the desktop reported a transport error. The reported trigger was an attempted…"
fp: {"id":"node-pty-failed-conpty-double-close","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-windows-heap-corruption","label":"windows heap corruption"}],"mechanisms":[{"id":"mechanism-node-pty-conpty-failed-connect-double-close","label":"node pty conpty failed connect double close"}],"fixes":[{"id":"workaround-upgrade-node-pty-conpty-cleanup","label":"upgrade node pty conpty cleanup"}],"unsafe":[{"id":"workaround-skip-failed-conpty-cleanup","label":"skip failed conpty cleanup"}],"refs":[{"url":"https://github.com/goat-si/goat/commit/de452bfe8a5266df6b43eb64c2b9fff91d8d991c","label":"goat-si/goat@de452bfe8a"},{"url":"https://github.com/goat-si/goat/blob/de452bfe8a5266df6b43eb64c2b9fff91d8d991c/patches/node-pty@1.2.0-beta.15.patch#L22-L60","label":"goat-si/goat: patches/node-pty@1.2.0-beta.15.patch"},{"url":"https://github.com/goat-si/goat/commit/de53d4bd85f337eb0e09fe2aa2b5270f375fa784","label":"goat-si/goat@de53d4bd85"},{"url":"https://github.com/goat-si/goat/blob/de53d4bd85f337eb0e09fe2aa2b5270f375fa784/apps/server/src/terminal/nodePtyNativeKill.test.ts#L33-L50","label":"goat-si/goat: apps/server/src/terminal/nodePtyNativeKill.test.ts"},{"url":"https://github.com/goat-si/goat/blob/de53d4bd85f337eb0e09fe2aa2b5270f375fa784/apps/server/src/terminal/nodePtyNativeKill.test.ts#L55-L103","label":"goat-si/goat: apps/server/src/terminal/nodePtyNativeKill.test.ts"}],"summary":"OBSERVED in GOAT's first commit message: after a ConPTY connection failed, the server child died with STATUSHEAPCORRUPTION (0xC0000374) and the desktop reported a transport error. The reported trigger was an attempted…","fixAnchor":"workaround","src":"cases/windows/exit-codes/node-pty-failed-conpty-double-close.md","related":[]}
---

## Symptom

OBSERVED in GOAT's first commit message: after a ConPTY connection failed, the server child died with `STATUS_HEAP_CORRUPTION (0xC0000374)` and the desktop reported a transport error. The reported trigger was an attempted direct launch of a Claude `.cmd` shim. This is a node-pty Windows backend bug, not evidence that every failed spawn corrupts the heap.

## Repro

INFERRED standalone probe, not run: on Windows, install Node and `node-pty@1.2.0-beta.15` in a temporary directory, write `@echo off` to `probe.cmd`, then save and run the following as `probe.js`. The PTY runs in a disposable Node child so a native crash does not terminate the observing process.

```js
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const program = `
  const pty = require('node-pty');
  const p = pty.spawn(process.argv[1], [], {name:'xterm', cols:80, rows:24, cwd:process.cwd(), env:process.env});
  p.onData(s => process.stdout.write(s));
  p.onExit(e => console.log('pty exit', e));
  setTimeout(() => p.kill(), 2000);
`;
const r = spawnSync(process.execPath, ['-e', program, path.resolve('probe.cmd')], {encoding:'utf8', timeout:10000});
console.log({status:r.status, signal:r.signal, error:r.error?.message, stdout:r.stdout, stderr:r.stderr});
```

The exact trigger and outcome depend on node-pty and Windows configuration; this sketch has not established a standalone crash. A `.cmd` launched directly is the attempted failed-connect path, not a claim that this example reproduces GOAT's complete setup.

## Cause

The first patch says native kill after failed connect corrupts the Windows heap. The follow-up commit attributes the problem to closing the same pseudoconsole twice. Its regression test drives the JavaScript agent with a fake native implementation whose close is deliberately idempotent; it does not itself exercise native ConPTY or prove a Windows crash.

## Workaround

GOAT upgraded from node-pty `1.2.0-beta.15` to `1.2.0-beta.18`, citing idempotent native cleanup. Validate the selected version on the target Windows environment. The earlier workaround skipped native cleanup following a failed connect; the follow-up says that leaves the pseudoconsole open, so it is not a complete fix. Handle launch errors and use a suitable executable or correctly dispatched shell when launching a command shim.

## Verification note

No Windows reproduction or Windows CI was run this round. The follow-up commit also explicitly reports its native Windows reproduction and Windows CI as not run; the recorded crash is from the earlier commit's account.

## Sources

- [goat-si/goat@de452bfe8a](https://github.com/goat-si/goat/commit/de452bfe8a5266df6b43eb64c2b9fff91d8d991c)
- [goat-si/goat: patches/node-pty@1.2.0-beta.15.patch](https://github.com/goat-si/goat/blob/de452bfe8a5266df6b43eb64c2b9fff91d8d991c/patches/node-pty@1.2.0-beta.15.patch#L22-L60)
- [goat-si/goat@de53d4bd85](https://github.com/goat-si/goat/commit/de53d4bd85f337eb0e09fe2aa2b5270f375fa784)
- [goat-si/goat: apps/server/src/terminal/nodePtyNativeKill.test.ts](https://github.com/goat-si/goat/blob/de53d4bd85f337eb0e09fe2aa2b5270f375fa784/apps/server/src/terminal/nodePtyNativeKill.test.ts#L33-L50)
- [goat-si/goat: apps/server/src/terminal/nodePtyNativeKill.test.ts](https://github.com/goat-si/goat/blob/de53d4bd85f337eb0e09fe2aa2b5270f375fa784/apps/server/src/terminal/nodePtyNativeKill.test.ts#L55-L103)
