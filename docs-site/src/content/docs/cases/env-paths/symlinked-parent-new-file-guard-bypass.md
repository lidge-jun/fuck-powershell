---
title: "a new file under a symlinked parent can bypass a literal path guard"
description: "OBSERVED in a reviewer reproduction with OS unrecorded: a first write through a symlinked directory created a protected file despite a guard on the literal path. Applicability to macOS and Linux is inferred from POSIX…"
fp: {"id":"symlinked-parent-new-file-guard-bypass","category":"env-paths","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos not-observed · source does not identify the test host","linux not-observed · source does not identify the test host"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-symlink-parent-resolution","label":"symlink parent resolution"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/892","label":"lidge-jun/opencodex#892"},{"url":"https://github.com/lidge-jun/opencodex/commit/89ae572f2d406e705272381a71e99cfca06343c3","label":"lidge-jun/opencodex@89ae572f2d"},{"url":"https://github.com/lidge-jun/opencodex/blob/89ae572f2d406e705272381a71e99cfca06343c3/src/config.ts#L144-L167","label":"lidge-jun/opencodex: src/config.ts"},{"url":"https://github.com/goat-si/goat/commit/3edd9a1ce4b571c5fdf86cc30bd22d1296dafe3a","label":"goat-si/goat@3edd9a1ce4"}],"summary":"OBSERVED in a reviewer reproduction with OS unrecorded: a first write through a symlinked directory created a protected file despite a guard on the literal path. Applicability to macOS and Linux is inferred from POSIX…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/symlinked-parent-new-file-guard-bypass.md","related":[]}
---

## Symptom

OBSERVED in a reviewer reproduction with OS unrecorded: a first write through a symlinked directory created a protected file despite a guard on the literal path. Applicability to macOS and Linux is inferred from POSIX symlink behavior.

## Repro

Create a symlink from an allowed directory to a protected directory, then attempt a first write to a nonexistent file through that symlink. A guard comparing only the literal destination can approve it. This sketch was not run here.

## Cause

A missing leaf cannot itself be resolved by ordinary `realpath`, but the operating system follows symlinked parent components when creating the file. INFERRED: leaving the nonexistent target literal makes a guard miss the destination directory.

## Workaround

Resolve the existing parent and apply the guard to that directory before the write, as in the cited fix. If an adversary can change the path concurrently, this check alone is subject to a race; use directory handles and appropriate no-follow controls for a security boundary.

## Sources

- [lidge-jun/opencodex#892](https://github.com/lidge-jun/opencodex/pull/892)
- [lidge-jun/opencodex@89ae572f2d](https://github.com/lidge-jun/opencodex/commit/89ae572f2d406e705272381a71e99cfca06343c3)
- [lidge-jun/opencodex: src/config.ts](https://github.com/lidge-jun/opencodex/blob/89ae572f2d406e705272381a71e99cfca06343c3/src/config.ts#L144-L167)
- [goat-si/goat@3edd9a1ce4](https://github.com/goat-si/goat/commit/3edd9a1ce4b571c5fdf86cc30bd22d1296dafe3a)
