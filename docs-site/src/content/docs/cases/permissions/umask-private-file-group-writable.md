---
title: "a permissive umask can leave private files group writable"
description: "The cited application documentation reports older private state files created with umask 002 could have mode 0664, leading a later migration to refuse them as group writable. OBSERVED: the PR reports reproducing the…"
fp: {"id":"umask-private-file-group-writable","category":"permissions","os":["linux","macos"],"versions":null,"applies":{},"appliesSummary":"linux · macos","verifiedOn":["linux version-unrecorded · lidge-jun/opencodex#6680","macos not-observed · file incident host not specified"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"},{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-umask-default-mode","label":"umask default mode"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/6680","label":"lidge-jun/opencodex#6680"},{"url":"https://github.com/lidge-jun/opencodex/commit/0033ede1cf3a6dffd6264b8bd05dd2beee58597c","label":"lidge-jun/opencodex@0033ede1cf"},{"url":"https://github.com/lidge-jun/opencodex/blob/0033ede1cf3a6dffd6264b8bd05dd2beee58597c/docs-site/src/content/docs/reference/cli/lifecycle.md#L882-L886","label":"lidge-jun/opencodex: docs-site/src/content/docs/reference/cli/lifecycle.md"},{"url":"https://github.com/lidge-jun/opencodex/issues/6668","label":"lidge-jun/opencodex#6668"}],"summary":"The cited application documentation reports older private state files created with umask 002 could have mode 0664, leading a later migration to refuse them as group writable. OBSERVED: the PR reports reproducing the…","fixAnchor":"workaround","src":"cases/cross-platform/permissions/umask-private-file-group-writable.md","related":[{"id":"systemd-user-namespace-root-overflow-uid","category":"permissions","title":"A hardened user service can see host root as an overflow UID","os":["linux"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]},{"id":"windows-unix-socket-lstat-eacces","category":"env-paths","title":"A working Windows Unix socket can be listed while lstat denies access","os":["windows"]}]}
---

## Symptom

The cited application documentation reports older private state files created with umask `002` could have mode `0664`, leading a later migration to refuse them as group writable. OBSERVED: the PR reports reproducing the refusal and recovery on a machine using a .deb package, and failures with umask `002` in test fixtures. macOS applicability is inferred.

## Repro

In a disposable directory, run `(umask 002; : > state; ls -l state)` with a shell whose default creation mode is 0666. Group write permission can appear. This sketch was not run here.

## Cause

A creation umask removes permission bits from the requested mode; it does not independently guarantee a private file. A requested 0666 mode combined with 0002 yields 0664.

## Workaround

For new private files, request mode 0600 and check existing files separately. The cited change improves the refusal message and documentation; the application advises `chmod 600` on a verified owned regular file to clear the mode refusal; ownership and symlink checks remain necessary.

## Sources

- [lidge-jun/opencodex#6680](https://github.com/lidge-jun/opencodex/pull/6680)
- [lidge-jun/opencodex@0033ede1cf](https://github.com/lidge-jun/opencodex/commit/0033ede1cf3a6dffd6264b8bd05dd2beee58597c)
- [lidge-jun/opencodex: docs-site/src/content/docs/reference/cli/lifecycle.md](https://github.com/lidge-jun/opencodex/blob/0033ede1cf3a6dffd6264b8bd05dd2beee58597c/docs-site/src/content/docs/reference/cli/lifecycle.md#L882-L886)
- [lidge-jun/opencodex#6668](https://github.com/lidge-jun/opencodex/issues/6668)
