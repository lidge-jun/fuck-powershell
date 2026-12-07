---
title: "Atomic replacement can silently take ownership of another user\\u2019s file"
description: "OBSERVED on Debian 12 with a writable Docker bind mount: a successful restore replaced a configuration owned by uid 987 with one owned by uid 1000 and mode 0600. The original service then got EACCES on its next read."
fp: {"id":"atomic-rename-replaces-file-ownership","category":"permissions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux Debian 12 kernel 6.18.18 · lidge-jun/opencodex#4197"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-file-access-denied","label":"file access denied"}],"mechanisms":[{"id":"mechanism-rename-replaces-inode","label":"rename replaces inode"}],"fixes":[{"id":"workaround-refuse-foreign-owner-replacement","label":"refuse foreign owner replacement"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/4197","label":"lidge-jun/opencodex#4197"},{"url":"https://github.com/lidge-jun/opencodex/pull/4227","label":"lidge-jun/opencodex#4227"}],"summary":"OBSERVED on Debian 12 with a writable Docker bind mount: a successful restore replaced a configuration owned by uid 987 with one owned by uid 1000 and mode 0600. The original service then got EACCES on its next read.","fixAnchor":"workaround","src":"cases/linux/permissions/atomic-rename-replaces-file-ownership.md","related":[]}
---

## Symptom

OBSERVED on Debian 12 with a writable Docker bind mount: a successful restore replaced a configuration owned by uid 987 with one owned by uid 1000 and mode 0600. The original service then got EACCES on its next read.

## Repro

The report starts with a 0600 file owned by 987:981, runs the writer as 1000:1000 on a writable bind mount, triggers its restore, and compares `stat` and the original user's read before and after. The inode changed along with uid and gid. Not rerun here.

## Cause

The writer creates and hardens a fresh 0600 temporary inode, then renames it over the destination. The new inode retains its own ownership and mode rather than the replaced file's metadata; a directory ACL did not restore the old user's access in the reported case.

## Workaround

The linked fix refuses writes when the existing target has a different uid and reports the failure. The guard skips the check when the effective uid or target owner is unavailable; it does not cover every ACL or metadata problem, and a pre-write ownership check alone cannot eliminate races. A metadata-preserving design must apply and verify the required owner, mode and ACL before replacement.

## Sources

- [lidge-jun/opencodex#4197](https://github.com/lidge-jun/opencodex/issues/4197)
- [lidge-jun/opencodex#4227](https://github.com/lidge-jun/opencodex/pull/4227)
