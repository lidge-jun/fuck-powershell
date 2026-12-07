---
title: "A child closing stdin can emit an asynchronous EPIPE"
description: "OBSERVED: a Linux test shard failed when a child exited without reading and its stdin stream emitted an unhandled EPIPE; a try/catch around the write did not catch the event."
fp: {"id":"linux-child-stdin-epipe-async","category":"streams","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · lidge-jun/opencodex@83cf732a53123e6d0aab8c99d240a4ef0e18b054"],"failure":"hard-error","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-child-stdin-epipe","label":"child stdin epipe"}],"mechanisms":[{"id":"mechanism-async-pipe-error","label":"async pipe error"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/83cf732a53123e6d0aab8c99d240a4ef0e18b054","label":"lidge-jun/opencodex@83cf732a53"},{"url":"https://github.com/lidge-jun/opencodex/blob/83cf732a53123e6d0aab8c99d240a4ef0e18b054/src/adapters/cursor/native-exec-desktop.ts#L173-L199","label":"lidge-jun/opencodex: src/adapters/cursor/native-exec-desktop.ts"}],"summary":"OBSERVED: a Linux test shard failed when a child exited without reading and its stdin stream emitted an unhandled EPIPE; a try/catch around the write did not catch the event.","fixAnchor":"workaround","src":"cases/linux/streams/linux-child-stdin-epipe-async.md","related":[]}
---

## Symptom

OBSERVED: a Linux test shard failed when a child exited without reading and its stdin stream emitted an unhandled EPIPE; a try/catch around the write did not catch the event.

## Repro

Not run: spawn a child that exits without reading, write a payload larger than the pipe buffer to child.stdin, and observe the stream error; timing affects reproduction.


```js
const { spawn } = require('node:child_process');
const child = spawn('true', [], { stdio: ['pipe', 'ignore', 'ignore'] });
child.stdin.on('error', err => console.error(err.code));
child.stdin.end(Buffer.alloc(4 * 1024 * 1024));
```

## Cause

INFERRED: the stream reports an in-flight broken pipe through an asynchronous error event, outside the synchronous try/catch.

## Workaround

Attach an error listener before writing. The cited executor ignores EPIPE and ERR_STREAM_DESTROYED only because child exit and stdout determine its contract; propagate unexpected errors and do not discard EPIPE if input delivery is required.

## Sources

- [lidge-jun/opencodex@83cf732a53](https://github.com/lidge-jun/opencodex/commit/83cf732a53123e6d0aab8c99d240a4ef0e18b054)
- [lidge-jun/opencodex: src/adapters/cursor/native-exec-desktop.ts](https://github.com/lidge-jun/opencodex/blob/83cf732a53123e6d0aab8c99d240a4ef0e18b054/src/adapters/cursor/native-exec-desktop.ts#L173-L199)
