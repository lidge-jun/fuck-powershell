---
title: "a Windows key path in GIT_SSH_COMMAND is parsed as shell words"
description: "A release helper constructs GITSSHCOMMAND by inserting a deploy-key path after ssh -i. A path containing spaces and backslashes can reach SSH as the wrong arguments, so the intended key is not used and the Git operation…"
fp: {"id":"git-ssh-command-windows-key-path","category":"args-quoting","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 · first-party probe 2026-12-07"],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-git","label":"git"}],"failsAs":[{"id":"error-ssh-command-failure","label":"ssh command failure"}],"mechanisms":[{"id":"mechanism-git-ssh-command-shell","label":"git ssh command shell"}],"fixes":[{"id":"workaround-quote-git-ssh-argument","label":"quote git ssh argument"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4","label":"lidge-jun/opencodex@59d6367d41"},{"url":"https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/scripts/release.ts#L132-L156","label":"lidge-jun/opencodex: scripts/release.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/tests/release-helper.test.ts#L362-L375","label":"lidge-jun/opencodex: tests/release-helper.test.ts"}],"summary":"A release helper constructs GITSSHCOMMAND by inserting a deploy-key path after ssh -i. A path containing spaces and backslashes can reach SSH as the wrong arguments, so the intended key is not used and the Git operation…","fixAnchor":"workaround","src":"cases/cross-platform/args-quoting/git-ssh-command-windows-key-path.md","related":[{"id":"macos-open-over-ssh-inherits-ssh-environment","category":"env-paths","title":"A GUI app launched over SSH can retain SSH session variables","os":["macos"]}]}
---

## Symptom

A release helper constructs `GIT_SSH_COMMAND` by inserting a deploy-key path after
`ssh -i`. A path containing spaces and backslashes can reach SSH as the wrong
arguments, so the intended key is not used and the Git operation can fail.

OBSERVED in the commit: the old helper interpolated the path unquoted. The new
test checks the complete generated string for a path with spaces and backslashes.
The commit reports that this assertion failed against the old implementation; it
does not record an actual Windows SSH error or a successful connection.

## Repro

INFERRED, with Git for Windows on PATH. This uses a local shell script to show the
arguments Git gives its SSH command; no key, server or network connection is needed.
Run in PowerShell in a disposable session:

```powershell
$script = Join-Path $env:TEMP ('fpx-ssh-args-' + [guid]::NewGuid().ToString('N') + '.sh')
[IO.File]::WriteAllText($script, '#!/bin/sh' + "`n" + 'printf "<%s>\n" "$@" >&2' + "`n" + 'exit 1' + "`n")
$scriptSh = $script.Replace('\', '/')
$env:GIT_SSH_VARIANT = 'ssh'
$env:GIT_SSH_COMMAND = 'sh "' + $scriptSh + '" -i C:\Users\Jun Kim\.ssh\key'
git ls-remote ssh://example.invalid/repo
$env:GIT_SSH_COMMAND = 'sh "' + $scriptSh + '" -i "C:\\Users\\Jun Kim\\.ssh\\key"'
git ls-remote ssh://example.invalid/repo
Remove-Item Env:GIT_SSH_COMMAND, Env:GIT_SSH_VARIANT
Remove-Item $script
```

The capture script intentionally exits 1, so Git reports failure in both runs.
Compare its printed argument lines: the first command is expected to split the key
path and consume backslashes; the second should pass one intact path after `-i`.
Git also appends its own connection arguments. These expectations have not been
verified on Windows in this round.

## Cause

`GIT_SSH_COMMAND` is a shell command string, not an argv array. Git's shell
interprets spaces and backslashes in the interpolated value before the SSH command
receives its arguments. This can occur on other platforms too; Windows paths make
both separators and spaces particularly easy to encounter. This is independent of
PowerShell's own argument parsing: the extra parsing happens inside Git.

## Workaround

Quote the entire key path for the shell that Git uses. The cited helper wraps the
argument in double quotes and escapes backslashes, double quotes, dollar signs and
backticks inside that quoted string. Generate this quoting at the point the command
string is built; a PowerShell variable or a native argv array alone does not quote
its contents for Git's later shell. For a fixed path, the second capture command
above illustrates the form. Test argument boundaries with the installed Git before
using a real remote.

## Verification note

No Windows execution was performed in this round. The source test verifies a
constructed string, not the actual invocation of SSH; the local capture repro and
its expected output are inferred from the cited change.

## macOS evidence

OBSERVED on macOS 26.6.2: `GIT_SSH_COMMAND='printf "<%s>\n" -i /tmp/key with space >&2; false' GIT_SSH_VARIANT=ssh git ls-remote ssh://example.invalid/repo` printed `<-i>`, `</tmp/key>`, `<with>`, `<space>` on separate lines, then Git reported that it could not read the remote repository. The deliberate `false` prevented any network connection. An unquoted Unix path with spaces is likewise split; the Windows backslash-path example differs.

## Sources

- [lidge-jun/opencodex@59d6367d41](https://github.com/lidge-jun/opencodex/commit/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4)
- [lidge-jun/opencodex: scripts/release.ts](https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/scripts/release.ts#L132-L156)
- [lidge-jun/opencodex: tests/release-helper.test.ts](https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/tests/release-helper.test.ts#L362-L375)
