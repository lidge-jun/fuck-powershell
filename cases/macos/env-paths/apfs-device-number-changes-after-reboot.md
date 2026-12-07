---
id: apfs-device-number-changes-after-reboot
title: "A persisted APFS device number can change after reboot"
category: env-paths
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 27 arm64 · lidge-jun/opencodex#7041"
refs:
  - https://github.com/lidge-jun/opencodex/issues/7041
  - https://github.com/lidge-jun/opencodex/pull/7061
ontology:
  affects: [env-macos]
  manifests_as: [error-stale-file-identity-refusal]
  caused_by: [mechanism-device-number-not-durable]
  mitigated_by: [workaround-durable-file-identity]
---

# A persisted APFS device number can change after reboot

## Symptom

OBSERVED on macOS 27 Apple Silicon with APFS: after reboot, an unchanged launcher was treated as foreign and repair was refused. Its saved device was 16777233, current device 16777232, with inode 154244100 unchanged.

## Repro

Install the private launcher, record its `stat` device and inode, reboot, and compare the saved identity with a fresh `stat`; the reported repair then refused the launcher. Not rerun here. A changed device number is not guaranteed on every reboot.

## Cause

The program persisted `st_dev` and `st_ino` as ownership identity. The observed APFS device number changed across the reboot even though owner, contents and inode matched.

## Workaround

The fix compares the persisted inode without requiring the saved device to match, retaining device plus inode for same-inspection checks. It also retains path, owner, permission and content validation. Inode alone is not a durable ownership proof; tests simulated device drift rather than rebooting.
