---
id: umask-private-file-group-writable
title: "a permissive umask can leave private files group writable"
category: permissions
os: [linux, macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · lidge-jun/opencodex#6680"
  - "macos not-observed · file incident host not specified"
refs:
  - https://github.com/lidge-jun/opencodex/pull/6680
  - https://github.com/lidge-jun/opencodex/commit/0033ede1cf3a6dffd6264b8bd05dd2beee58597c
  - https://github.com/lidge-jun/opencodex/blob/0033ede1cf3a6dffd6264b8bd05dd2beee58597c/docs-site/src/content/docs/reference/cli/lifecycle.md#L882-L886
  - https://github.com/lidge-jun/opencodex/issues/6668
ontology:
  affects: [env-linux, env-macos]
  manifests_as: [error-access-denied]
  caused_by: [mechanism-umask-default-mode]
---

# a permissive umask can leave private files group writable

## Symptom

The cited application documentation reports older private state files created with umask `002` could have mode `0664`, leading a later migration to refuse them as group writable. OBSERVED: the PR reports reproducing the refusal and recovery on a machine using a .deb package, and failures with umask `002` in test fixtures. macOS applicability is inferred.

## Repro

In a disposable directory, run `(umask 002; : > state; ls -l state)` with a shell whose default creation mode is 0666. Group write permission can appear. This sketch was not run here.

## Cause

A creation umask removes permission bits from the requested mode; it does not independently guarantee a private file. A requested 0666 mode combined with 0002 yields 0664.

## Workaround

For new private files, request mode 0600 and check existing files separately. The cited change improves the refusal message and documentation; the application advises `chmod 600` on a verified owned regular file to clear the mode refusal; ownership and symlink checks remain necessary.
