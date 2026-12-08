---
title: "A macOS runner can lack GNU timeout and Bash mapfile"
description: "OBSERVED on macOS 26.2 arm64: a batch runner exited 69 because GNU timeout was unavailable; with it installed, system Bash 3.2.57 then reported mapfile: command not found."
fp: {"id":"macos-system-bash-and-gnu-timeout","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26.2 arm64 · lidge-jun/opencodex#5439"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-macos-tool-version-gap","label":"macos tool version gap"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/2765","label":"goat-si/goat#2765"},{"url":"https://github.com/lidge-jun/opencodex/issues/5439","label":"lidge-jun/opencodex#5439"},{"url":"https://github.com/goat-si/goat/commit/a423d359aec02f94d50dfa25c2eead9201f5feaa","label":"goat-si/goat@a423d359ae"}],"summary":"OBSERVED on macOS 26.2 arm64: a batch runner exited 69 because GNU timeout was unavailable; with it installed, system Bash 3.2.57 then reported mapfile: command not found.","fixAnchor":"workaround","src":"cases/macos/versions/macos-system-bash-and-gnu-timeout.md","related":[{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"browser-env-cmd-wrapper-splits-url","category":"args-quoting","title":"BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]},{"id":"msys-rewrites-slash-args","category":"args-quoting","title":"Git Bash rewrites /c into C:/ before the child sees it, so the cmd hop that fixed PowerShell breaks the moment bash is in the chain","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat#2765](https://github.com/goat-si/goat/pull/2765)
- [lidge-jun/opencodex#5439](https://github.com/lidge-jun/opencodex/issues/5439)
- [goat-si/goat@a423d359ae](https://github.com/goat-si/goat/commit/a423d359aec02f94d50dfa25c2eead9201f5feaa)
