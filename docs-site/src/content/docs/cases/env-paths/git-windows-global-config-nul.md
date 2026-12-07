---
title: "Git for Windows can reject NUL as the global config file"
description: "OBSERVED: the commit records Git for Windows 2.56 returning fatal: unable to access 'NUL': Invalid argument with GITCONFIGGLOBAL=NUL, breaking fixture setup."
fp: {"id":"git-windows-global-config-nul","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-einval","label":"einval"}],"mechanisms":[{"id":"mechanism-git-windows-global-config-nul","label":"git windows global config nul"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/9a15cf2d8d5e48891d10830f68981a34be156a4b","label":"lidge-jun/opencodex@9a15cf2d8d"},{"url":"https://github.com/lidge-jun/opencodex/blob/9a15cf2d8d5e48891d10830f68981a34be156a4b/tests/helpers/git-fixture.ts#L14-L22","label":"lidge-jun/opencodex: tests/helpers/git-fixture.ts"}],"summary":"OBSERVED: the commit records Git for Windows 2.56 returning fatal: unable to access 'NUL': Invalid argument with GITCONFIGGLOBAL=NUL, breaking fixture setup.","fixAnchor":"workaround","src":"cases/windows/env-paths/git-windows-global-config-nul.md","related":[{"id":"macos-fd-duplication-floor-soft-limit","category":"processes","title":"A descriptor duplication floor above the soft limit fails","os":["macos"]},{"id":"macos-unix-socket-path-limit","category":"env-paths","title":"A long temporary directory makes Unix socket setup fail on macOS","os":["macos"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex@9a15cf2d8d](https://github.com/lidge-jun/opencodex/commit/9a15cf2d8d5e48891d10830f68981a34be156a4b)
- [lidge-jun/opencodex: tests/helpers/git-fixture.ts](https://github.com/lidge-jun/opencodex/blob/9a15cf2d8d5e48891d10830f68981a34be156a4b/tests/helpers/git-fixture.ts#L14-L22)
