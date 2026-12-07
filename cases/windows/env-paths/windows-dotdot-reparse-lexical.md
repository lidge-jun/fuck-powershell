---
id: windows-dotdot-reparse-lexical
title: "A Windows link target containing dot dot can resolve differently from POSIX"
category: env-paths
versions: "both"
failure: silent
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9
  - https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/src/codex/catalog/heal-observation.ts#L29-L44
  - https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/tests/codex-integration/codex-catalog-self-heal.test.ts#L713-L733
ontology:
  affects: [env-windows, runtime-node]
  caused_by: [mechanism-win32-path-normalization]
---

# A Windows link target containing dot dot can resolve differently from POSIX

## Symptom

OBSERVED: the commit reports measured Windows behavior: "Windows normalizes .. lexically across junctions/reparse points and even past missing components". The change adds separate host-specific resolution. It does not identify an end-user error.

## Repro

Build a disposable tree with `a/catalog.json` containing `A` and `b/subdir` plus `b/catalog.json` containing `B`. Create `a/bridge` as a directory junction to `b/subdir` on Windows (a directory symlink on POSIX), then create `a/link.json` as a file symlink with the literal relative target `bridge/../catalog.json`. Read `a/link.json` using Node `readFileSync`. The cited test expects `A` on Windows and `B` on POSIX. Creating a file symlink on Windows may require Developer Mode or privilege; this standalone sketch has not been run in this lane.

## Cause

Windows and POSIX can apply dot-dot normalization at different points relative to reparse-point traversal; a lexical simulation of POSIX traversal may select another parent.

## Workaround

Use the platform filesystem traversal semantics for the actual operation. Preserve uncertainty on failed reads and revalidate path evidence when security depends on it.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.
