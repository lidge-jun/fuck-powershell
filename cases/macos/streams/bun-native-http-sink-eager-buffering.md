---
id: bun-native-http-sink-eager-buffering
title: "An unread HTTP client may not backpressure a Bun response stream"
category: streams
os: [macos]
failure: silent
context: [agent, ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded arm64 · lidge-jun/opencodex@d59d0c19cf"
refs:
  - https://github.com/lidge-jun/opencodex/commit/d59d0c19cf5b40f9233f9ee875e13913fdd0f43c
  - https://github.com/lidge-jun/opencodex/blob/d59d0c19cf5b40f9233f9ee875e13913fdd0f43c/devlog/_plan/260731_macos_rss_retention/100_darwin_eager_optin.md#L185-L220
ontology:
  affects: [env-macos, runtime-bun]
  caused_by: [mechanism-bun-http-native-sink-buffering]
  mitigated_by: [workaround-measure-stream-backpressure]
---

# An unread HTTP client may not backpressure a Bun response stream

## Symptom

OBSERVED: on Bun 1.3.14 macOS arm64, a test with an unread HTTP client produced its full 4 MiB stream without observing a producer park in 67 attempts. The native response sink absorbed the data.

## Repro

Run the cited revision's `scripts/darwin-eager-abort-stress.ts` and examine its backpressure-unreachable counts. Not rerun here; its probe covers a finite 4 MiB schedule, not arbitrary stream lengths.

## Cause

In this experiment the native HTTP response sink drained the JS stream despite the unread client. A JS queue bound alone therefore did not bound the native sink's buffering.

## Workaround

Instrument actual producer parking and native memory in backpressure tests; report an unobserved park rather than treating delivered bytes as proof. Bound application queues and validate memory under realistic stream lengths; the experiment does not establish a runtime fix.
