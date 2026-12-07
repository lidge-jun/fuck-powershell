---
id: linux-child-stdin-epipe-async
title: "A child closing stdin can emit an asynchronous EPIPE"
category: streams
os: [linux]
failure: hard-error
context: [script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · lidge-jun/opencodex@83cf732a53123e6d0aab8c99d240a4ef0e18b054"
refs:
  - https://github.com/lidge-jun/opencodex/commit/83cf732a53123e6d0aab8c99d240a4ef0e18b054
  - https://github.com/lidge-jun/opencodex/blob/83cf732a53123e6d0aab8c99d240a4ef0e18b054/src/adapters/cursor/native-exec-desktop.ts#L173-L199
ontology:
  affects: [env-linux]
  manifests_as: [error-child-stdin-epipe]
  caused_by: [mechanism-async-pipe-error]
---

# A child closing stdin can emit an asynchronous EPIPE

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
