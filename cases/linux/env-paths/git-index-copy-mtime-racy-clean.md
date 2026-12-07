---
id: git-index-copy-mtime-racy-clean
title: "A freshly copied Git index can miss a same-tick same-size edit"
category: env-paths
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "linux not-observed · racy-index failure inferred from code review; goat-si/goat@b18adb24c6"
refs:
  - https://github.com/goat-si/goat/commit/b18adb24c6846e123b73e540eac8f50a1c007053
  - https://github.com/goat-si/goat/blob/b18adb24c6846e123b73e540eac8f50a1c007053/crates/goat2-host/src/worktree/snapshot.rs#L121-L135
ontology:
  affects: [env-linux]
  caused_by: [mechanism-git-index-copy-mtime-racy-clean]
---

# A freshly copied Git index can miss a same-tick same-size edit

## Symptom

INFERRED from the commit’s code review: a snapshot could retain old content despite a same-tick same-size edit. The reported Linux fail-before suite covers multiple changes and does not identify this failure.

## Repro

Not run here: create and index a file, change it to equal-length content in the same filesystem timestamp tick, copy the index without preserving mtime, and run `git add -A` with `GIT_INDEX_FILE` set to the copy. Compare the staged blob against the working file. Timing and filesystem resolution matter.

## Cause

INFERRED from the code comment: Git uses the index mtime to identify potentially racy entries requiring content checks. A fresh copy can make an entry look safely older, so the unchanged stat data is trusted.

## Workaround

The implementation copies the index while preserving its original modification time, making Git recheck racy entries.
