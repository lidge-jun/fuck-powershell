---
title: "A Bun tee and pull-based rewrite can stall a macOS response stream"
description: "OBSERVED: the issue reporter recorded on macOS Darwin 25.5.0 arm64, Bun 1.3.14 and OpenCodex 2.10.2, a streamed response with client-facing repairs enabled returned upstream HTTP 200, but the client received zero SSE…"
fp: {"id":"bun-darwin-tee-stream-rewrite-stalls","category":"streams","os":["macos"],"versions":null,"applies":{"arch":["arm64"]},"appliesSummary":"macos · arch arm64","verifiedOn":["macos version-unrecorded arm64 · lidge-jun/opencodex#1127"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-bun-tee-pull-rewrite-stall","label":"bun tee pull rewrite stall"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/1127","label":"lidge-jun/opencodex#1127"},{"url":"https://github.com/lidge-jun/opencodex/pull/947","label":"lidge-jun/opencodex#947"}],"summary":"OBSERVED: the issue reporter recorded on macOS Darwin 25.5.0 arm64, Bun 1.3.14 and OpenCodex 2.10.2, a streamed response with client-facing repairs enabled returned upstream HTTP 200, but the client received zero SSE…","fixAnchor":"workaround","src":"cases/macos/streams/bun-darwin-tee-stream-rewrite-stalls.md","related":[]}
---

## Symptom

OBSERVED: the issue reporter recorded on macOS Darwin 25.5.0 arm64, Bun 1.3.14 and OpenCodex 2.10.2, a streamed response with client-facing repairs enabled returned upstream HTTP 200, but the client received zero SSE events within 35 seconds. This is a forwarding stall, distinct from memory retention by a slow tee branch.

## Repro

The issue reports an A/B test using the same Responses relay and configuration, with `streamMode: "eager-relay"`, snapshot repair, and missing terminal item ID repair enabled: send a streaming `/v1/responses` request on macOS. Stock v2.10.2 sent no SSE events within 35 seconds; a build with the transport gate sent events and completed. This draft did not run the provider-dependent test.

## Cause

The reported transport selection routes rewrite traffic through `ReadableStream.tee()` followed by a JavaScript pull-based rewrite. INFERRED from the A/B comparison and PR analysis: that composition stalls on the affected Darwin/Bun path. The evidence does not isolate a minimal runtime bug or establish that every tee stalls.

## Workaround

The issue reports that a transport gate allowing the single-reader eager relay with inline rewriting completed the A/B run. PR #947 proposes a bounded eager relay with inline rewriting for the affected path (the PR was closed without merging). Preserve backpressure, cancellation, and bounded buffering. The reported patched A/B run completed; the exact runtime conditions and other stream paths may differ.

## Sources

- [lidge-jun/opencodex#1127](https://github.com/lidge-jun/opencodex/issues/1127)
- [lidge-jun/opencodex#947](https://github.com/lidge-jun/opencodex/pull/947)
