---
title: "a Windows key path in GIT_SSH_COMMAND is parsed as shell words"
description: "args-quoting landmine — hard-error (windows · macos)"
sidebar:
  label: "git ssh command windows key PATH"
---

<p class="case-eyebrow">args quoting · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#git-ssh-command-shell">git-ssh-command-shell</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 · first-party probe 2026-12-07</span></div><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">SSH COMMAND FAILURE</span></div><div class="row"><span class="k">Mechanism</span><span class="v">git ssh command shell</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">quote git ssh argument</span></span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4>
- <https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/scripts/release.ts#L132-L156>
- <https://github.com/lidge-jun/opencodex/blob/59d6367d41e2ec5f818255d15be9a2ab4db4fbb4/tests/release-helper.test.ts#L362-L375>
