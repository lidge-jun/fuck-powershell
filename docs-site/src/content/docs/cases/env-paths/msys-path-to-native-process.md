---
title: "A shell drive path passed as data is not a native Windows path"
description: "OBSERVED: GOAT's Windows release workflow recorded spawn makensis ENOENT after an NSIS directory in /c/... form was added to GITHUBPATH: the workflow comment says Bash could use the entry but native Node spawn could…"
fp: {"id":"msys-path-to-native-process","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["ci","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-shell-drive-path-to-native","label":"shell drive path to native"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/9260c1e465817aa911e749a96e2e6dcc52d967fd","label":"goat-si/goat@9260c1e465"},{"url":"https://github.com/goat-si/goat/blob/9260c1e465817aa911e749a96e2e6dcc52d967fd/.github/workflows/goat2-release.yml#L659-L663","label":"goat-si/goat: .github/workflows/goat2-release.yml"},{"url":"https://github.com/goat-si/goat/commit/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19","label":"goat-si/goat@36ab02f53e"},{"url":"https://github.com/goat-si/goat/blob/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19/.github/workflows/goat2-release.yml#L648-L652","label":"goat-si/goat: .github/workflows/goat2-release.yml"},{"url":"https://github.com/goat-si/goat/commit/520855be0153e529cb0237f418af5a663737f523","label":"goat-si/goat@520855be01"},{"url":"https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/apps/server/src/workspace/WorkspacePaths.ts#L111-L116","label":"goat-si/goat: apps/server/src/workspace/WorkspacePaths.ts"},{"url":"https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/packages/shared/src/path.ts#L62-L73","label":"goat-si/goat: packages/shared/src/path.ts"}],"summary":"OBSERVED: GOAT's Windows release workflow recorded spawn makensis ENOENT after an NSIS directory in /c/... form was added to GITHUBPATH: the workflow comment says Bash could use the entry but native Node spawn could…","fixAnchor":"workaround","src":"cases/windows/env-paths/msys-path-to-native-process.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@9260c1e465](https://github.com/goat-si/goat/commit/9260c1e465817aa911e749a96e2e6dcc52d967fd)
- [goat-si/goat: .github/workflows/goat2-release.yml](https://github.com/goat-si/goat/blob/9260c1e465817aa911e749a96e2e6dcc52d967fd/.github/workflows/goat2-release.yml#L659-L663)
- [goat-si/goat@36ab02f53e](https://github.com/goat-si/goat/commit/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19)
- [goat-si/goat: .github/workflows/goat2-release.yml](https://github.com/goat-si/goat/blob/36ab02f53e39ef1d2b61ad8e2b5de776fb7a7a19/.github/workflows/goat2-release.yml#L648-L652)
- [goat-si/goat@520855be01](https://github.com/goat-si/goat/commit/520855be0153e529cb0237f418af5a663737f523)
- [goat-si/goat: apps/server/src/workspace/WorkspacePaths.ts](https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/apps/server/src/workspace/WorkspacePaths.ts#L111-L116)
- [goat-si/goat: packages/shared/src/path.ts](https://github.com/goat-si/goat/blob/520855be0153e529cb0237f418af5a663737f523/packages/shared/src/path.ts#L62-L73)
