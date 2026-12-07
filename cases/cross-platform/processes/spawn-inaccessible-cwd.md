---
id: spawn-inaccessible-cwd
title: "A missing working directory can make an installed executable fail to spawn"
category: processes
os: [macos, linux]
failure: misleading-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos not-observed · platform of incident unrecorded"
  - "linux version-unrecorded · goat-si/goat#2408"
refs:
  - https://github.com/goat-si/goat/commit/0a5a20914dab89582732e224ad5c4ba14851fd0d
  - https://github.com/goat-si/goat/blob/0a5a20914dab89582732e224ad5c4ba14851fd0d/apps/server/src/cli/serverWorkingDirectory.ts#L8-L40
  - https://github.com/goat-si/goat/pull/2408
ontology:
  affects: [env-macos, env-linux]
  manifests_as: [error-enoent]
  caused_by: [mechanism-spawn-inaccessible-cwd]
  mitigated_by: [workaround-spawn-inaccessible-cwd]
---

# A missing working directory can make an installed executable fail to spawn

## Symptom

OBSERVED on Linux: an installed executable failed to spawn with EACCES when its inherited working directory was /root and inaccessible to the process user. The diagnosis incorrectly reported the executable as missing. The change also covers deleted working directories.

## Repro

Not run: configure a subprocess with a nonexistent cwd and launch an existing executable, such as /bin/echo. Compare with a launch using an accessible cwd.

## Cause

INFERRED: process creation must establish the requested working directory before executing the command; failure of that step can surface through the same spawn error channel as a missing executable. A deleted inherited directory can also make cwd resolution fail.

## Workaround

Check the working directory separately from executable lookup. Choose an accessible home directory or root for background launches, and report the actual failing path. Changing cwd can alter relative path semantics.
