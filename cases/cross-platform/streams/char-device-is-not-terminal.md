---
id: char-device-is-not-terminal
title: "Character device status does not imply a terminal"
category: streams
os: [macos, linux]
failure: misleading-error
context: [script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · platform not recorded in evidence"
  - "linux not-observed · platform not recorded in evidence"
refs:
  - https://github.com/lidge-jun/opencodex/commit/1214d285428e025339f8e9a0de0d92c211f191a7
  - https://github.com/lidge-jun/opencodex/blob/1214d285428e025339f8e9a0de0d92c211f191a7/go/internal/cli/isatty_unix.go#L7-L14
ontology:
  affects: [env-macos, env-linux]
  manifests_as: [error-unexpected-prompt]
  caused_by: [mechanism-char-device-not-tty]
---

# Character device status does not imply a terminal

## Symptom

The commit reports that redirected /dev/null was mistaken for a terminal and caused a paste prompt. The OS of the observed run is not recorded.

## Repro

Not run: compare a character-device mode check on stdin redirected from /dev/null with an isatty check on that same descriptor.


```sh
python3 -c 'import os,stat; s=os.fstat(0); print("character device:", stat.S_ISCHR(s.st_mode), "terminal:", os.isatty(0))' </dev/null
```

## Cause

INFERRED: /dev/null has character-device mode but does not implement terminal attributes. Character-device classification covers more than terminals.

## Workaround

Use isatty or a terminal-attributes ioctl on the actual input descriptor before showing an interactive prompt.
