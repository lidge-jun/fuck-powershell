---
id: macos-lsof-missing-from-path
title: "A macOS login PATH without sbin can hide lsof"
category: env-paths
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#656"
refs:
  - https://github.com/goat-si/goat/issues/656
  - https://github.com/goat-si/goat/commit/d66af91c8e96fe1a21b06e7ca400da55c98302d8
  - https://github.com/goat-si/goat/blob/d66af91c8e96fe1a21b06e7ca400da55c98302d8/packages/ssh/src/tunnel.ts#L2091-L2115
ontology:
  affects: [env-macos]
  manifests_as: [error-macos-lsof-missing-from-path]
  caused_by: [mechanism-macos-lsof-missing-from-path]
---

# A macOS login PATH without sbin can hide lsof

## Symptom

OBSERVED: a Mac login PATH omitted `/usr/sbin`; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although `/usr/sbin/lsof` existed.

## Repro

Not run here: on a Mac where `/usr/sbin/lsof` exists, run `PATH=/usr/bin:/bin command -v lsof` in a shell and compare with `test -x /usr/sbin/lsof`.

## Cause

Command lookup searches PATH; the recorded login environment did not include the directory containing lsof. This listener probe also could not use Linux `/proc`.

## Workaround

The fix adds sbin directories, tries explicit lsof paths, and checks probe availability before stopping the old service.
