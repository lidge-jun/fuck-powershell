---
title: "A saved Bash descriptor can keep a pipe open after an exec redirection"
description: "OBSERVED in a macOS Bash 3.2 SSH deadline test: a pipe failed to close while the launched command was running, so the test waited for EOF until its 180-second timeout."
fp: {"id":"bash-redirect-saved-fd-keeps-pipe-open","category":"streams","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#2781"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-pipe-eof-delayed","label":"pipe eof delayed"}],"mechanisms":[{"id":"mechanism-bash-saved-redirect-fd","label":"bash saved redirect fd"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/2781","label":"goat-si/goat#2781"},{"url":"https://github.com/goat-si/goat/commit/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f","label":"goat-si/goat@ead93e65b4"},{"url":"https://github.com/goat-si/goat/blob/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f/packages/ssh/src/remoteDeadline.test.ts#L240-L247","label":"goat-si/goat: packages/ssh/src/remoteDeadline.test.ts"}],"summary":"OBSERVED in a macOS Bash 3.2 SSH deadline test: a pipe failed to close while the launched command was running, so the test waited for EOF until its 180-second timeout.","fixAnchor":"workaround","src":"cases/macos/streams/bash-redirect-saved-fd-keeps-pipe-open.md","related":[]}
---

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

## Sources

- [goat-si/goat#2781](https://github.com/goat-si/goat/pull/2781)
- [goat-si/goat@ead93e65b4](https://github.com/goat-si/goat/commit/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f)
- [goat-si/goat: packages/ssh/src/remoteDeadline.test.ts](https://github.com/goat-si/goat/blob/ead93e65b4285a2da7c27e11f7cc2cd7e92bf19f/packages/ssh/src/remoteDeadline.test.ts#L240-L247)
