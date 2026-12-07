---
title: "Canceling an async Bun stream can crash the process"
description: "OBSERVED: the upstream issue records a segmentation fault on macOS 15.7.7 arm64 with Bun 1.3.14 and a bus error on 1.4.0-canary.1. It also reports reproduction on Linux arm64 in the Bun 1.3.14 Docker image."
fp: {"id":"bun-async-pull-cancel-segfault","category":"streams","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos 15.7.7 arm64 · https://github.com/oven-sh/bun/issues/32111","linux version-unrecorded arm64 · lidge-jun/opencodex@6c8dda3f87"],"failure":"hard-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-bun-async-stream-crash","label":"bun async stream crash"}],"mechanisms":[{"id":"mechanism-bun-async-pull-cancel-race","label":"bun async pull cancel race"}],"fixes":[{"id":"workaround-avoid-async-pull-cancel","label":"avoid async pull cancel"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/c777c8e76ce4333f5ed6422a7f4bbcc64d49442b","label":"lidge-jun/opencodex@c777c8e76c"},{"url":"https://github.com/lidge-jun/opencodex/blob/c777c8e76ce4333f5ed6422a7f4bbcc64d49442b/devlog/_plan/260731_macos_rss_retention/000_plan.md#L50-L62","label":"lidge-jun/opencodex: devlog/_plan/260731_macos_rss_retention/000_plan.md"},{"url":"https://github.com/lidge-jun/opencodex/commit/6c8dda3f877214328650c93c62fa599bbd0f6e26","label":"lidge-jun/opencodex@6c8dda3f87"},{"url":"https://github.com/lidge-jun/opencodex/blob/6c8dda3f877214328650c93c62fa599bbd0f6e26/devlog/_plan/260723_win_mem_safestream/001_research.md#L54-L62","label":"lidge-jun/opencodex: devlog/_plan/260723_win_mem_safestream/001_research.md"},{"url":"https://github.com/oven-sh/bun/issues/32111","label":"oven-sh/bun#32111"},{"url":"https://github.com/oven-sh/bun/pull/32120","label":"oven-sh/bun#32120"}],"summary":"OBSERVED: the upstream issue records a segmentation fault on macOS 15.7.7 arm64 with Bun 1.3.14 and a bus error on 1.4.0-canary.1. It also reports reproduction on Linux arm64 in the Bun 1.3.14 Docker image.","fixAnchor":"workaround","src":"cases/cross-platform/streams/bun-async-pull-cancel-segfault.md","related":[]}
---

## Symptom

OBSERVED: the upstream issue records a segmentation fault on macOS 15.7.7 arm64 with Bun 1.3.14 and a bus error on 1.4.0-canary.1. It also reports reproduction on Linux arm64 in the Bun 1.3.14 Docker image.

## Repro

Exercise cancellation of an async-pull response while the producer is active, as in upstream Bun issue #32111. Not rerun here; the cited record does not provide a minimal standalone command.

## Cause

The upstream PR diagnoses callback user-data type confusion on abort, plus a sink signal lifetime bug; its ASAN run recorded a heap-buffer-overflow. This crash is distinct from RSS retention.

## Workaround

The project gated its eager stream path and kept the existing tee path by default on Darwin. Upstream merged a fix in #32120; verify the actual Bun build and its release notes before relying on it. The documented 402-abort opt-in probe did not prove every cancellation schedule safe.

## Sources

- [lidge-jun/opencodex@c777c8e76c](https://github.com/lidge-jun/opencodex/commit/c777c8e76ce4333f5ed6422a7f4bbcc64d49442b)
- [lidge-jun/opencodex: devlog/_plan/260731_macos_rss_retention/000_plan.md](https://github.com/lidge-jun/opencodex/blob/c777c8e76ce4333f5ed6422a7f4bbcc64d49442b/devlog/_plan/260731_macos_rss_retention/000_plan.md#L50-L62)
- [lidge-jun/opencodex@6c8dda3f87](https://github.com/lidge-jun/opencodex/commit/6c8dda3f877214328650c93c62fa599bbd0f6e26)
- [lidge-jun/opencodex: devlog/_plan/260723_win_mem_safestream/001_research.md](https://github.com/lidge-jun/opencodex/blob/6c8dda3f877214328650c93c62fa599bbd0f6e26/devlog/_plan/260723_win_mem_safestream/001_research.md#L54-L62)
- [oven-sh/bun#32111](https://github.com/oven-sh/bun/issues/32111)
- [oven-sh/bun#32120](https://github.com/oven-sh/bun/pull/32120)
