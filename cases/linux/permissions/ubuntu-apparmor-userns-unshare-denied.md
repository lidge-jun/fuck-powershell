---
id: ubuntu-apparmor-userns-unshare-denied
title: "Unshare can fail while bubblewrap creates a namespace under restrictive AppArmor settings"
category: permissions
os: [linux]
applies:
  distro: [ubuntu]
  lsm: [apparmor]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 26.04.1 kernel=7.0.0 · goat-si/goat@3edd552079e08dcac1e66354e3966e060a929f9f"
refs:
  - https://github.com/goat-si/goat/commit/3edd552079e08dcac1e66354e3966e060a929f9f
  - https://github.com/goat-si/goat/blob/3edd552079e08dcac1e66354e3966e060a929f9f/devlog/_chase/261114_lanes/next2-X1.md#L38-L44
ontology:
  affects: [env-linux]
  manifests_as: [error-eperm]
  caused_by: [mechanism-apparmor-userns-restriction]
---

# Unshare can fail while bubblewrap creates a namespace under restrictive AppArmor settings

## Symptom

OBSERVED on Ubuntu 26.04.1 with kernel 7.0.0-43: `unshare --user --net` failed writing `/proc/self/uid_map` with `Operation not permitted`; bubblewrap 0.11.1 created a user and network namespace and showed loopback up.

## Repro

On the recorded runner, with both `kernel.apparmor_restrict_unprivileged_userns` and `kernel.apparmor_restrict_unprivileged_unconfined` set to 1, the probe compared:

```sh
unshare --user --net
bwrap --unshare-user --unshare-net --dev-bind / / --proc /proc ip -br addr
```

The bubblewrap command combines the recorded arguments and loopback check; it was not rerun here.

## Cause

INFERRED: the recorded restrictive AppArmor configuration is associated with the failed unshare. The evidence does not isolate the exact rule responsible for the difference between executables; availability of one namespace tool does not prove another can use it.

## Workaround

Use the bubblewrap invocation when its installed profile and permissions allow it, and verify the intended workload inside the namespace. The first probe did not establish that the browser workload worked inside bubblewrap.
