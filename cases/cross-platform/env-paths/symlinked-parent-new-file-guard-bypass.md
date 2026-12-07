---
id: symlinked-parent-new-file-guard-bypass
title: "a new file under a symlinked parent can bypass a literal path guard"
category: env-paths
os: [macos, linux]
failure: silent
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · source does not identify the test host"
  - "linux not-observed · source does not identify the test host"
refs:
  - https://github.com/lidge-jun/opencodex/pull/892
  - https://github.com/lidge-jun/opencodex/commit/89ae572f2d406e705272381a71e99cfca06343c3
  - https://github.com/lidge-jun/opencodex/blob/89ae572f2d406e705272381a71e99cfca06343c3/src/config.ts#L144-L167
  - https://github.com/goat-si/goat/commit/3edd9a1ce4b571c5fdf86cc30bd22d1296dafe3a
ontology:
  affects: [env-macos, env-linux]
  caused_by: [mechanism-symlink-parent-resolution]
---

# a new file under a symlinked parent can bypass a literal path guard

## Symptom

OBSERVED in a reviewer reproduction with OS unrecorded: a first write through a symlinked directory created a protected file despite a guard on the literal path. Applicability to macOS and Linux is inferred from POSIX symlink behavior.

## Repro

Create a symlink from an allowed directory to a protected directory, then attempt a first write to a nonexistent file through that symlink. A guard comparing only the literal destination can approve it. This sketch was not run here.

## Cause

A missing leaf cannot itself be resolved by ordinary `realpath`, but the operating system follows symlinked parent components when creating the file. INFERRED: leaving the nonexistent target literal makes a guard miss the destination directory.

## Workaround

Resolve the existing parent and apply the guard to that directory before the write, as in the cited fix. If an adversary can change the path concurrently, this check alone is subject to a race; use directory handles and appropriate no-follow controls for a security boundary.
