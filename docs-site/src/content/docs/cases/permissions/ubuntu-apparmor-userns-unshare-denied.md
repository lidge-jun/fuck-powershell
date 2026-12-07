---
title: "Unshare can fail while bubblewrap creates a namespace under restrictive AppArmor settings"
description: "OBSERVED on Ubuntu 26.04.1 with kernel 7.0.0-43: unshare --user --net failed writing /proc/self/uidmap with Operation not permitted; bubblewrap 0.11.1 created a user and network namespace and showed loopback up."
fp: {"id":"ubuntu-apparmor-userns-unshare-denied","category":"permissions","os":["linux"],"versions":null,"applies":{"distro":[{"name":"ubuntu","range":null}],"lsm":["apparmor"]},"appliesSummary":"linux · distro ubuntu · lsm apparmor","verifiedOn":["linux ubuntu 26.04.1 kernel=7.0.0 · goat-si/goat@3edd552079e08dcac1e66354e3966e060a929f9f"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-apparmor-userns-restriction","label":"apparmor userns restriction"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/3edd552079e08dcac1e66354e3966e060a929f9f","label":"goat-si/goat@3edd552079"},{"url":"https://github.com/goat-si/goat/blob/3edd552079e08dcac1e66354e3966e060a929f9f/devlog/_chase/261114_lanes/next2-X1.md#L38-L44","label":"goat-si/goat: devlog/_chase/261114_lanes/next2-X1.md"}],"summary":"OBSERVED on Ubuntu 26.04.1 with kernel 7.0.0-43: unshare --user --net failed writing /proc/self/uidmap with Operation not permitted; bubblewrap 0.11.1 created a user and network namespace and showed loopback up.","fixAnchor":"workaround","src":"cases/linux/permissions/ubuntu-apparmor-userns-unshare-denied.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@3edd552079](https://github.com/goat-si/goat/commit/3edd552079e08dcac1e66354e3966e060a929f9f)
- [goat-si/goat: devlog/_chase/261114_lanes/next2-X1.md](https://github.com/goat-si/goat/blob/3edd552079e08dcac1e66354e3966e060a929f9f/devlog/_chase/261114_lanes/next2-X1.md#L38-L44)
