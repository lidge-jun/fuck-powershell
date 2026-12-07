---
id: macos-system-bash-and-gnu-timeout
title: "A macOS runner can lack GNU timeout and Bash mapfile"
category: versions
os: [macos]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos 26.2 arm64 · lidge-jun/opencodex#5439"
refs:
  - https://github.com/goat-si/goat/pull/2765
  - https://github.com/lidge-jun/opencodex/issues/5439
  - https://github.com/goat-si/goat/commit/a423d359aec02f94d50dfa25c2eead9201f5feaa
ontology:
  affects: [env-macos]
  manifests_as: [error-command-not-recognized]
  caused_by: [mechanism-macos-tool-version-gap]
---

# A macOS runner can lack GNU timeout and Bash mapfile

## Symptom

OBSERVED on macOS 26.2 arm64: a batch runner exited 69 because GNU `timeout` was unavailable; with it installed, system Bash 3.2.57 then reported `mapfile: command not found`.

## Repro

```bash
# On a stock macOS system Bash with no GNU coreutils on PATH; not run for this draft.
command -v timeout || echo 'timeout unavailable'
/bin/bash -c 'mapfile -t lines'
```

## Cause

The runner assumed GNU coreutils and a Bash 4 builtin. Stock macOS provides an older system Bash, while GNU timeout is an additional dependency. Adding timeout alone does not upgrade the interpreter. The watchdog code in the cited GOAT commit similarly notes that Bash 3.2 lacks EPOCHREALTIME.

## Workaround

Install and explicitly select a compatible newer Bash and GNU coreutils, accounting for the installed timeout executable's actual name and PATH; or implement and test portable alternatives for both facilities. The issue requests a portable runner but does not document a completed fix.
