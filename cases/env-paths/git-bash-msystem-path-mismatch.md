---
id: git-bash-msystem-path-mismatch
title: "Replacing PATH while keeping MSYSTEM can break Git subprocesses"
category: env-paths
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/ede422f01fa736ca06dc81fb6bf23a20e5249f76
  - https://github.com/LilMGenius/show-me-the-env/blob/ede422f01fa736ca06dc81fb6bf23a20e5249f76/test/snapshot.test.mjs#L33-L41
ontology:
  affects: [env-windows]
  manifests_as: [error-git-process-crash]
  caused_by: [mechanism-msystem-path-mismatch]
---

# Replacing PATH while keeping MSYSTEM can break Git subprocesses

## Symptom

OBSERVED: the test comment reports Git 2.55.0.windows.5 died with 0xC0000005 and no output starting git-receive-pack after PATH was replaced while MSYSTEM remained inherited.

## Repro

From Git Bash, run Node with a temporary local Git repository and local bare remote. Spawn Git for a push with an environment that retains MSYSTEM but replaces PATH with only the Git executable directory and Node directory, excluding Git usr/bin and mingw64/bin. Compare a run with MSYSTEM removed. This minimal sketch is unverified and depends on Git version and installation layout.

## Cause

The commit attributes the failure to Git not adding its shell directories when MSYSTEM is already set. The precise causal chain has not been independently checked.

## Workaround

When constructing a reduced environment, clear MSYSTEM or preserve the matching Git Bash directories. Test the actual push on the supported Git installation.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
