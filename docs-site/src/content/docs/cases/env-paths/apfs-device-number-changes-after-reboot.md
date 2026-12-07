---
title: "A persisted APFS device number can change after reboot"
description: "OBSERVED on macOS 27 Apple Silicon with APFS: after reboot, an unchanged launcher was treated as foreign and repair was refused. Its saved device was 16777233, current device 16777232, with inode 154244100 unchanged."
fp: {"id":"apfs-device-number-changes-after-reboot","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27 arm64 · lidge-jun/opencodex#7041"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-stale-file-identity-refusal","label":"stale file identity refusal"}],"mechanisms":[{"id":"mechanism-device-number-not-durable","label":"device number not durable"}],"fixes":[{"id":"workaround-durable-file-identity","label":"durable file identity"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/7041","label":"lidge-jun/opencodex#7041"},{"url":"https://github.com/lidge-jun/opencodex/pull/7061","label":"lidge-jun/opencodex#7061"}],"summary":"OBSERVED on macOS 27 Apple Silicon with APFS: after reboot, an unchanged launcher was treated as foreign and repair was refused. Its saved device was 16777233, current device 16777232, with inode 154244100 unchanged.","fixAnchor":"workaround","src":"cases/macos/env-paths/apfs-device-number-changes-after-reboot.md","related":[]}
---

## Symptom

OBSERVED on macOS 27 Apple Silicon with APFS: after reboot, an unchanged launcher was treated as foreign and repair was refused. Its saved device was 16777233, current device 16777232, with inode 154244100 unchanged.

## Repro

Install the private launcher, record its `stat` device and inode, reboot, and compare the saved identity with a fresh `stat`; the reported repair then refused the launcher. Not rerun here. A changed device number is not guaranteed on every reboot.

## Cause

The program persisted `st_dev` and `st_ino` as ownership identity. The observed APFS device number changed across the reboot even though owner, contents and inode matched.

## Workaround

The fix compares the persisted inode without requiring the saved device to match, retaining device plus inode for same-inspection checks. It also retains path, owner, permission and content validation. Inode alone is not a durable ownership proof; tests simulated device drift rather than rebooting.

## Sources

- [lidge-jun/opencodex#7041](https://github.com/lidge-jun/opencodex/issues/7041)
- [lidge-jun/opencodex#7061](https://github.com/lidge-jun/opencodex/pull/7061)
