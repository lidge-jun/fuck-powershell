---
title: "A slow tee branch can amplify macOS Bun streaming memory"
description: "OBSERVED: on Bun 1.3.14 macOS arm64, a lagging tee branch peaked at 249.8 MiB external memory versus 4.1 MiB for a single reader in an isolated experiment. RSS remained high after GC; HTTP single-reader runs also…"
fp: {"id":"bun-macos-rss-retention-stream-tee","category":"streams","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded arm64 · lidge-jun/opencodex@4c8bc612f0"],"failure":"silent","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-stream-tee-slow-branch-buffering","label":"stream tee slow branch buffering"}],"fixes":[{"id":"workaround-bound-stream-inspection","label":"bound stream inspection"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/4c8bc612f02210de0c0bccafbd7734b6ffa40dd4","label":"lidge-jun/opencodex@4c8bc612f0"},{"url":"https://github.com/lidge-jun/opencodex/blob/4c8bc612f02210de0c0bccafbd7734b6ffa40dd4/devlog/_plan/260731_macos_rss_retention/000_plan.md#L58-L79","label":"lidge-jun/opencodex: devlog/_plan/260731_macos_rss_retention/000_plan.md"}],"summary":"OBSERVED: on Bun 1.3.14 macOS arm64, a lagging tee branch peaked at 249.8 MiB external memory versus 4.1 MiB for a single reader in an isolated experiment. RSS remained high after GC; HTTP single-reader runs also…","fixAnchor":"workaround","src":"cases/macos/streams/bun-macos-rss-retention-stream-tee.md","related":[]}
---

## Symptom

OBSERVED: on Bun 1.3.14 macOS arm64, a lagging tee branch peaked at 249.8 MiB external memory versus 4.1 MiB for a single reader in an isolated experiment. RSS remained high after GC; HTTP single-reader runs also retained substantial RSS.

## Repro

The recorded experiment fed 4,000 64-KiB chunks through a tee with one lagging branch and compared a single reader, three runs each. The temporary harness was not preserved at the cited path; not rerun here.

## Cause

A faster tee consumer permits chunks to accumulate for the slower branch. INFERRED: allocator or HTTP buffering contributes to retained RSS; the single-reader HTTP control shows removing tee alone does not explain all of it.

## Workaround

Bound inspection buffers and use a single reader with inline inspection where its cancellation semantics are acceptable. Measure peak external memory and RSS separately; the evidence does not establish that this alone returns RSS to the OS.

## Sources

- [lidge-jun/opencodex@4c8bc612f0](https://github.com/lidge-jun/opencodex/commit/4c8bc612f02210de0c0bccafbd7734b6ffa40dd4)
- [lidge-jun/opencodex: devlog/_plan/260731_macos_rss_retention/000_plan.md](https://github.com/lidge-jun/opencodex/blob/4c8bc612f02210de0c0bccafbd7734b6ffa40dd4/devlog/_plan/260731_macos_rss_retention/000_plan.md#L58-L79)
