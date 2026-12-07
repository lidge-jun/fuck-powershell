---
id: apt-package-index-stale-or-missing
title: "A stale apt index can make a package install fetch a removed version"
category: env-paths
os: [linux]
applies:
  distro: [ubuntu]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 24.04 · LilMGenius/show-me-the-env@5a635392a4"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/5a635392a4b0a74fd0772d6fdb4ee459ff77719e
  - https://github.com/LilMGenius/show-me-the-env/blob/5a635392a4b0a74fd0772d6fdb4ee459ff77719e/src/managers.mjs#L24-L29
ontology:
  affects: [env-linux]
  manifests_as: [error-apt-download-404]
  caused_by: [mechanism-stale-apt-index]
  mitigated_by: [workaround-update-apt-index]
---

# A stale apt index can make a package install fetch a removed version

## Symptom

OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404.

## Repro

On an apt-based system with a stale package index, run `apt-get install tmux` after the mirror has removed the indexed package version. This is a historical condition, not rerun here.

## Cause

INFERRED: The locally cached package index names the version and archive path to fetch; the remote repository can change independently.

## Workaround

Run `apt-get update` successfully before `apt-get install`, and surface errors from either step. A current index does not remedy a broken repository or network.
