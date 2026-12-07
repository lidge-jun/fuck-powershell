---
title: "A freshly copied Git index can miss a same-tick same-size edit"
description: "INFERRED from the commit’s code review: a snapshot could retain old content despite a same-tick same-size edit. The reported Linux fail-before suite covers multiple changes and does not identify this failure."
fp: {"id":"git-index-copy-mtime-racy-clean","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux not-observed · racy-index failure inferred from code review; goat-si/goat@b18adb24c6"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-git-index-copy-mtime-racy-clean","label":"git index copy mtime racy clean"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/b18adb24c6846e123b73e540eac8f50a1c007053","label":"goat-si/goat@b18adb24c6"},{"url":"https://github.com/goat-si/goat/blob/b18adb24c6846e123b73e540eac8f50a1c007053/crates/goat2-host/src/worktree/snapshot.rs#L121-L135","label":"goat-si/goat: crates/goat2-host/src/worktree/snapshot.rs"}],"summary":"INFERRED from the commit’s code review: a snapshot could retain old content despite a same-tick same-size edit. The reported Linux fail-before suite covers multiple changes and does not identify this failure.","fixAnchor":"workaround","src":"cases/linux/env-paths/git-index-copy-mtime-racy-clean.md","related":[]}
---

## Symptom

INFERRED from the commit’s code review: a snapshot could retain old content despite a same-tick same-size edit. The reported Linux fail-before suite covers multiple changes and does not identify this failure.

## Repro

Not run here: create and index a file, change it to equal-length content in the same filesystem timestamp tick, copy the index without preserving mtime, and run `git add -A` with `GIT_INDEX_FILE` set to the copy. Compare the staged blob against the working file. Timing and filesystem resolution matter.

## Cause

INFERRED from the code comment: Git uses the index mtime to identify potentially racy entries requiring content checks. A fresh copy can make an entry look safely older, so the unchanged stat data is trusted.

## Workaround

The implementation copies the index while preserving its original modification time, making Git recheck racy entries.

## Sources

- [goat-si/goat@b18adb24c6](https://github.com/goat-si/goat/commit/b18adb24c6846e123b73e540eac8f50a1c007053)
- [goat-si/goat: crates/goat2-host/src/worktree/snapshot.rs](https://github.com/goat-si/goat/blob/b18adb24c6846e123b73e540eac8f50a1c007053/crates/goat2-host/src/worktree/snapshot.rs#L121-L135)
