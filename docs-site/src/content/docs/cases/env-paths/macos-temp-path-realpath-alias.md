---
title: "macOS temporary path aliases break literal path comparisons"
description: "OBSERVED: an OpenCodex test failed on macOS when a temporary directory returned under /var was compared to the /private/var path obtained after changing directory."
fp: {"id":"macos-temp-path-realpath-alias","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@50cbf5162748dbf539d4b40544dda92ccb4585c1"],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-posix-path-alias","label":"posix path alias"}],"fixes":[{"id":"workaround-realpath-both-sides","label":"realpath both sides"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/50cbf5162748dbf539d4b40544dda92ccb4585c1","label":"lidge-jun/opencodex@50cbf51627"},{"url":"https://github.com/lidge-jun/opencodex/blob/50cbf5162748dbf539d4b40544dda92ccb4585c1/devlog/_plan/260731_pr_landing_round/000_plan.md#L15-L17","label":"lidge-jun/opencodex: devlog/_plan/260731_pr_landing_round/000_plan.md"},{"url":"https://github.com/goat-si/goat/commit/2a27e153559bc400cf5d1799eee68083c129b3ad","label":"goat-si/goat@2a27e15355"},{"url":"https://github.com/goat-si/goat/commit/598f9dfd1f2781248c9dad79bd56998fb6d4cbef","label":"goat-si/goat@598f9dfd1f"},{"url":"https://github.com/goat-si/goat/commit/5a1b245e4e9aa3556f0c4f199f9ba9d9ad230685","label":"goat-si/goat@5a1b245e4e"},{"url":"https://github.com/goat-si/goat/commit/d91c04d8000f0fbeb18209627d2a70b551c09a0f","label":"goat-si/goat@d91c04d800"},{"url":"https://github.com/goat-si/goat/issues/3380","label":"goat-si/goat#3380"}],"summary":"OBSERVED: an OpenCodex test failed on macOS when a temporary directory returned under /var was compared to the /private/var path obtained after changing directory.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-temp-path-realpath-alias.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"macos-bash32-xtracefd-unsupported","category":"versions","title":"Bash 3.2 sends xtrace to stderr instead of BASH_XTRACEFD","os":["macos"]}]}
---

## Symptom

OBSERVED: an OpenCodex test failed on macOS when a temporary directory returned under `/var` was compared to the `/private/var` path obtained after changing directory.

## Repro

On a macOS host where the temporary path has this alias, create a directory under `/var`, change into it, and compare the original string with the physical current directory. This sketch was not run here; the exact temporary path depends on the host.

## Cause

The `/var` spelling can refer to the same location as `/private/var`; resolving a path can change its spelling. INFERRED: raw string equality then mistakes the same directory for two different directories.

## Workaround

Resolve both existing paths with `realpath` before comparing them, as recommended in the cited record; that record does not establish that the change was applied. Resolution requires the paths to exist and does not by itself guard against later filesystem changes.

## Sources

- [lidge-jun/opencodex@50cbf51627](https://github.com/lidge-jun/opencodex/commit/50cbf5162748dbf539d4b40544dda92ccb4585c1)
- [lidge-jun/opencodex: devlog/_plan/260731_pr_landing_round/000_plan.md](https://github.com/lidge-jun/opencodex/blob/50cbf5162748dbf539d4b40544dda92ccb4585c1/devlog/_plan/260731_pr_landing_round/000_plan.md#L15-L17)
- [goat-si/goat@2a27e15355](https://github.com/goat-si/goat/commit/2a27e153559bc400cf5d1799eee68083c129b3ad)
- [goat-si/goat@598f9dfd1f](https://github.com/goat-si/goat/commit/598f9dfd1f2781248c9dad79bd56998fb6d4cbef)
- [goat-si/goat@5a1b245e4e](https://github.com/goat-si/goat/commit/5a1b245e4e9aa3556f0c4f199f9ba9d9ad230685)
- [goat-si/goat@d91c04d800](https://github.com/goat-si/goat/commit/d91c04d8000f0fbeb18209627d2a70b551c09a0f)
- [goat-si/goat#3380](https://github.com/goat-si/goat/issues/3380)
