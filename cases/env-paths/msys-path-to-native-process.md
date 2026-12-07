---
id: msys-path-to-native-process
title: "A shell drive path passed as data is not a native Windows path"
category: env-paths
versions: "both"
failure: misleading-error
context: [ci, script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/9260c1e465817aa911e749a96e2e6dcc52d967fd
  - https://github.com/goat-si/goat/blob/9260c1e465817aa911e749a96e2e6dcc52d967fd/.github/workflows/goat2-release.yml#L659-L663
  - https://github.com/goat-si/goat/commit/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19
  - https://github.com/goat-si/goat/blob/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19/.github/workflows/goat2-release.yml#L648-L652
  - https://github.com/goat-si/goat/commit/520855be0153e529cb0237f418af5a663737f523
  - https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/apps/server/src/workspace/WorkspacePaths.ts#L111-L116
  - https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/packages/shared/src/path.ts#L62-L73
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-enoent]
  caused_by: [mechanism-shell-drive-path-to-native]
  related_to: [case:msys-rewrites-slash-args]
---

# A shell drive path passed as data is not a native Windows path

## Symptom

OBSERVED: GOAT's Windows release workflow recorded `spawn makensis ENOENT` after an NSIS directory in `/c/...` form was added to `GITHUB_PATH`: the workflow comment says Bash could use the entry but native Node spawn could not. Another commit explains that Node resolves `/c/...` against the current drive, for example as `C:\c\...`, rather than as the Git Bash drive mount.

## Repro

Historical sketch: on Windows, run native Node from PowerShell with `node -e "console.log(require('node:path').resolve('/c/example'))"`. Compare the result with `C:\example`; the actual current drive affects the result. This supplies the path as a JavaScript string, avoiding MSYS argument conversion. For the CI variant, put an existing native executable's directory in Git Bash `/c/...` form into `GITHUB_PATH` on a Windows GitHub Actions runner, and in a later step use native Node to spawn the executable by name. Compare with a run writing the directory using `cygpath -w`; ensure no other PATH entry supplies the executable.

## Cause

INFERRED: an MSYS or Cygwin mount path transported through a file, environment, or other data channel does not automatically gain the shell's mount interpretation in a native Windows process. A rooted `/c/example` is instead handled under native Windows path rules. This differs from the separate automatic rewriting of arguments when an MSYS process launches a native child.

## Workaround

Convert shell paths at the boundary using `cygpath -w` before storing them for native consumers, including `GITHUB_PATH`. If implementing conversion without the shell, handle only mount forms you can identify; arbitrary shell mounts require the actual mount table. Preserve the intended drive and test the consumer's resulting path.

## Verification note

The release workflow and source comments report the behavior; these sketches have not been run on Windows in this round.
