---
id: ext4-inode-reuse
title: "ext4 can reuse a deleted file inode immediately"
category: env-paths
os: [linux]
failure: silent
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · lidge-jun/opencodex@1f83564a828acdbc4e246a87db8dc872cd742501"
refs:
  - https://github.com/lidge-jun/opencodex/pull/998
  - https://github.com/lidge-jun/opencodex/commit/1f83564a828acdbc4e246a87db8dc872cd742501
  - https://github.com/lidge-jun/opencodex/blob/1f83564a828acdbc4e246a87db8dc872cd742501/src/lib/windows-secret-acl.ts#L49-L72
  - https://github.com/goat-si/goat/commit/98b357b7a2f33e3aba18cb95950e435f45190c5d
ontology:
  affects: [env-linux]
  caused_by: [mechanism-inode-reuse]
---

# ext4 can reuse a deleted file inode immediately

## Symptom

OBSERVED: a Linux CI test failed because its inode-based guard assumed a replacement would have a different inode. A recorded ext4 probe reused the inode in 100 of 100 unlink and recreate cycles; ctime differed in those trials. The source infers that the prior memo could credit the replacement with the original file’s hardening.

## Repro

On an ext4 filesystem, repeatedly stat a file, unlink it, create a new file at the same path, and compare device and inode numbers. Reuse depends on filesystem allocation; this sketch was not run here.

## Cause

Once an unlinked inode is free, the filesystem may reuse its number. INFERRED: a cached `dev:ino` pair cannot establish that a later pathname names the original file.

## Workaround

The cited memo adds nanosecond ctime and repeats hardening on changes or unverifiable identity. This was effective in the recorded trials, but timestamps and inode numbers are not a universal proof against replacement; hold an open descriptor or use a stronger synchronization protocol when identity is security-critical.
