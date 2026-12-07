---
id: xdg-open-missing-headless
title: "A missing xdg-open emits an asynchronous spawn error"
category: env-paths
os: [linux]
applies:
  session: [headless]
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "linux not-observed · commit describes the failure; lidge-jun/opencodex@ff6916abcd"
refs:
  - https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de
  - https://github.com/lidge-jun/opencodex/blob/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de/src/open-url.ts#L12-L25
ontology:
  affects: [env-linux]
  manifests_as: [error-enoent]
  caused_by: [mechanism-missing-opener-spawn-error]
  mitigated_by: [workaround-handle-opener-spawn-error]
---

# A missing xdg-open emits an asynchronous spawn error

## Symptom

A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log is recorded.

## Repro

With xdg-open absent from PATH, spawn it with Node without an `error` listener. Illustrative; not run here.

## Cause

INFERRED from the implementation: executable lookup fails with ENOENT and Node delivers that failure as an asynchronous child error event.

## Workaround

The fix attaches an error listener to prevent the unhandled error from terminating the process. A caller can also offer the URL for manual opening; installing xdg-utils may supply the command, but does not guarantee a working graphical session.
