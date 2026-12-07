---
id: readonly-destination-blocks-atomic-replace
title: "A read-only destination can block an atomic replacement on Windows"
category: env-paths
versions: "both"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2
  - https://github.com/lidge-jun/opencodex/blob/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2/src/lib/codex-catalog-read-only.ts#L1-L19
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-eperm]
  caused_by: [mechanism-readonly-destination-blocks-atomic-replace]
---

# A read-only destination can block an atomic replacement on Windows

## Symptom

OBSERVED: the source reports `catalog sync skipped: EPERM ...` while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation.

## Repro

In a disposable Windows directory create a destination and a sibling temporary file. Set the destination attribute with `attrib +R destination.txt`; attempt `require('node:fs').renameSync('temp.txt','destination.txt')` from Node. Clear the attribute with `attrib -R destination.txt` and retry. This standalone sketch is inferred, not independently verified in this lane.

## Cause

The destination read-only file attribute can prevent replacement on Windows, independently of an open-handle sharing conflict.

## Workaround

For a destination the application owns, inspect the attribute after a permission refusal, clear it deliberately if the application policy permits, then retry once. Preserve unrelated errors and avoid changing unrelated files.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
