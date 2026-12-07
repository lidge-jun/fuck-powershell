---
title: "A stale apt index can make a package install fetch a removed version"
description: "OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404."
fp: {"id":"apt-package-index-stale-or-missing","category":"env-paths","os":["linux"],"versions":null,"applies":{"distro":[{"name":"ubuntu","range":null}]},"appliesSummary":"linux · distro ubuntu","verifiedOn":["linux Ubuntu 24.04 · LilMGenius/show-me-the-env@5a635392a4"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-apt-download-404","label":"apt download 404"}],"mechanisms":[{"id":"mechanism-stale-apt-index","label":"stale apt index"}],"fixes":[{"id":"workaround-update-apt-index","label":"update apt index"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/5a635392a4b0a74fd0772d6fdb4ee459ff77719e","label":"LilMGenius/show-me-the-env@5a635392a4"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/5a635392a4b0a74fd0772d6fdb4ee459ff77719e/src/managers.mjs#L24-L29","label":"LilMGenius/show-me-the-env: src/managers.mjs"}],"summary":"OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404.","fixAnchor":"workaround","src":"cases/linux/env-paths/apt-package-index-stale-or-missing.md","related":[]}
---

## Symptom

OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404.

## Repro

On an apt-based system with a stale package index, run `apt-get install tmux` after the mirror has removed the indexed package version. This is a historical condition, not rerun here.

## Cause

INFERRED: The locally cached package index names the version and archive path to fetch; the remote repository can change independently.

## Workaround

Run `apt-get update` successfully before `apt-get install`, and surface errors from either step. A current index does not remedy a broken repository or network.

## Sources

- [LilMGenius/show-me-the-env@5a635392a4](https://github.com/LilMGenius/show-me-the-env/commit/5a635392a4b0a74fd0772d6fdb4ee459ff77719e)
- [LilMGenius/show-me-the-env: src/managers.mjs](https://github.com/LilMGenius/show-me-the-env/blob/5a635392a4b0a74fd0772d6fdb4ee459ff77719e/src/managers.mjs#L24-L29)
