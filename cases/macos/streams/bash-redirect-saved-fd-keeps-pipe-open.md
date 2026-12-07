---
id: bash-redirect-saved-fd-keeps-pipe-open
title: "A saved Bash descriptor can keep a pipe open after an exec redirection"
category: streams
os: [macos]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#2781"
refs:
  - https://github.com/goat-si/goat/pull/2781
  - https://github.com/goat-si/goat/commit/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f
  - https://github.com/goat-si/goat/blob/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f/packages/ssh/src/remoteDeadline.test.ts#L240-L247
ontology:
  affects: [env-macos]
  manifests_as: [error-pipe-eof-delayed]
  caused_by: [mechanism-bash-saved-redirect-fd]
---

# A saved Bash descriptor can keep a pipe open after an exec redirection

## Symptom

OBSERVED in a macOS Bash 3.2 SSH deadline test: a pipe failed to close while the launched command was running, so the test waited for EOF until its 180-second timeout.

## Repro

```sh
# With fd 3 already open to a pipe writer; illustrative, not run for this draft.
exec 3>&- /bin/cat "$release" >/dev/null
```

## Cause

The PR attributes this to Bash 3.2 kept a saved copy of fd 3 in the command launched with the combined redirection and exec. That copy retained the write end, delaying EOF until the command exited.

## Workaround

Close the descriptor in a separate statement before replacing the shell: `exec 3>&-` followed by `exec /bin/cat "$release" >/dev/null`. Check all other inherited write descriptors if EOF remains delayed.
