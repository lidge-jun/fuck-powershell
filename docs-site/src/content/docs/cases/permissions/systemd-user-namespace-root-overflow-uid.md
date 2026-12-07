---
title: "A hardened user service can see host root as an overflow UID"
description: "OBSERVED on Ubuntu with systemd 255.4: a user service with PrivateTmp=yes or ProtectSystem=full saw /usr/bin/systemd-run owned by UID 65534, while the host saw root ownership. A check requiring UID 0 rejected the…"
fp: {"id":"systemd-user-namespace-root-overflow-uid","category":"permissions","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux Ubuntu systemd 255.4 · lidge-jun/opencodex#9379"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-systemctl","label":"systemctl"}],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-user-namespace-overflow-owner","label":"user namespace overflow owner"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/9379","label":"lidge-jun/opencodex#9379"}],"summary":"OBSERVED on Ubuntu with systemd 255.4: a user service with PrivateTmp=yes or ProtectSystem=full saw /usr/bin/systemd-run owned by UID 65534, while the host saw root ownership. A check requiring UID 0 rejected the…","fixAnchor":"workaround","src":"cases/linux/permissions/systemd-user-namespace-root-overflow-uid.md","related":[{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]},{"id":"windows-unix-socket-lstat-eacces","category":"env-paths","title":"A working Windows Unix socket can be listed while lstat denies access","os":["windows"]}]}
---

## Symptom

OBSERVED on Ubuntu with systemd 255.4: a user service with `PrivateTmp=yes` or `ProtectSystem=full` saw `/usr/bin/systemd-run` owned by UID 65534, while the host saw root ownership. A check requiring UID 0 rejected the launcher even though invoking it through a user scope succeeded.

## Repro

Not rerun here. In a disposable user unit, compare the output of `stat -c %u /usr/bin/systemd-run` and `cat /proc/self/uid_map` with and without `PrivateTmp=yes` or `ProtectSystem=full`. The report recorded UID 0 and a full map in the plain unit, versus UID 65534 and `1001 1001 1` with either protection.

## Cause

The reported filesystem isolation created a user namespace in which host UID 0 was unmapped. An unmapped owner is presented as an overflow UID, so checking the visible UID alone cannot prove host ownership.

## Workaround

The report requests a trustworthy host-ownership attestation or a secure manager-mediated launch design and does not establish a verified fix. Do not treat the overflow UID as root: multiple unmapped owners can appear identical. Keep trust checks fail-closed while arranging independent verification.

## Sources

- [lidge-jun/opencodex#9379](https://github.com/lidge-jun/opencodex/issues/9379)
