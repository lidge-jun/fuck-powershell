---
id: systemd-user-namespace-root-overflow-uid
title: "A hardened user service can see host root as an overflow UID"
category: permissions
os: [linux]
applies:
  init: [systemd]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu systemd 255.4 · lidge-jun/opencodex#9379"
refs:
  - https://github.com/lidge-jun/opencodex/issues/9379
ontology:
  affects: [env-linux]
  invokes: [command-systemctl]
  manifests_as: [error-access-denied]
  caused_by: [mechanism-user-namespace-overflow-owner]
---

# A hardened user service can see host root as an overflow UID

## Symptom

OBSERVED on Ubuntu with systemd 255.4: a user service with `PrivateTmp=yes` or `ProtectSystem=full` saw `/usr/bin/systemd-run` owned by UID 65534, while the host saw root ownership. A check requiring UID 0 rejected the launcher even though invoking it through a user scope succeeded.

## Repro

Not rerun here. In a disposable user unit, compare the output of `stat -c %u /usr/bin/systemd-run` and `cat /proc/self/uid_map` with and without `PrivateTmp=yes` or `ProtectSystem=full`. The report recorded UID 0 and a full map in the plain unit, versus UID 65534 and `1001 1001 1` with either protection.

## Cause

The reported filesystem isolation created a user namespace in which host UID 0 was unmapped. An unmapped owner is presented as an overflow UID, so checking the visible UID alone cannot prove host ownership.

## Workaround

The report requests a trustworthy host-ownership attestation or a secure manager-mediated launch design and does not establish a verified fix. Do not treat the overflow UID as root: multiple unmapped owners can appear identical. Keep trust checks fail-closed while arranging independent verification.
