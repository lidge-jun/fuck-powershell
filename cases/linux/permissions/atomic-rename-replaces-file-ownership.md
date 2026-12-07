---
id: atomic-rename-replaces-file-ownership
title: "Atomic replacement can silently take ownership of another user\u2019s file"
category: permissions
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Debian 12 kernel 6.18.18 · lidge-jun/opencodex#4197"
refs:
  - https://github.com/lidge-jun/opencodex/issues/4197
  - https://github.com/lidge-jun/opencodex/pull/4227
ontology:
  affects: [env-linux]
  manifests_as: [error-file-access-denied]
  caused_by: [mechanism-rename-replaces-inode]
  mitigated_by: [workaround-refuse-foreign-owner-replacement]
---

# Atomic replacement can silently take ownership of another user’s file

## Symptom

OBSERVED on Debian 12 with a writable Docker bind mount: a successful restore replaced a configuration owned by uid 987 with one owned by uid 1000 and mode 0600. The original service then got EACCES on its next read.

## Repro

The report starts with a 0600 file owned by 987:981, runs the writer as 1000:1000 on a writable bind mount, triggers its restore, and compares `stat` and the original user's read before and after. The inode changed along with uid and gid. Not rerun here.

## Cause

The writer creates and hardens a fresh 0600 temporary inode, then renames it over the destination. The new inode retains its own ownership and mode rather than the replaced file's metadata; a directory ACL did not restore the old user's access in the reported case.

## Workaround

The linked fix refuses writes when the existing target has a different uid and reports the failure. The guard skips the check when the effective uid or target owner is unavailable; it does not cover every ACL or metadata problem, and a pre-write ownership check alone cannot eliminate races. A metadata-preserving design must apply and verify the required owner, mode and ACL before replacement.
