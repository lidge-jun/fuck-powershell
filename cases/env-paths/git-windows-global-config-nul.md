---
id: git-windows-global-config-nul
title: "Git for Windows can reject NUL as the global config file"
category: env-paths
versions: "both"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/9a15cf2d8d5e48891d10830f68981a34be156a4b
  - https://github.com/lidge-jun/opencodex/blob/9a15cf2d8d5e48891d10830f68981a34be156a4b/tests/helpers/git-fixture.ts#L14-L22
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-einval]
  caused_by: [mechanism-git-windows-global-config-nul]
---

# Git for Windows can reject NUL as the global config file

## Symptom

OBSERVED: the commit records Git for Windows 2.56 returning `fatal: unable to access 'NUL': Invalid argument` with `GIT_CONFIG_GLOBAL=NUL`, breaking fixture setup.

## Repro

In a disposable PowerShell session with Git for Windows 2.56, run `$env:GIT_CONFIG_GLOBAL='NUL'; git config --global --list`, then set it to `/dev/null` and repeat. Restore the original environment value afterward. This independent sketch has not been executed in this lane.

## Cause

The commit reports that Git for Windows rejects the Windows device spelling in this config-path use while its compatibility layer maps `/dev/null` to its null device; it does not identify the exact rejection implementation.

## Workaround

For this Git configuration override use `/dev/null` on the tested Git for Windows version, and check command success. A nonexistent file is not always equivalent to an empty global config.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
