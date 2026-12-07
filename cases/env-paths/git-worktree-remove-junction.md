---
id: git-worktree-remove-junction
title: "Git worktree removal on Windows can follow or leave directory junctions"
category: env-paths
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/fa42465ff6484cad4301e65c40dbf68668fd05a5
  - https://github.com/goat-si/goat/blob/fa42465ff6484cad4301e65c40dbf68668fd05a5/apps/server/src/vcs/worktreeRemoval.ts#L12-L23
  - https://github.com/goat-si/goat/blob/fa42465ff6484cad4301e65c40dbf68668fd05a5/apps/server/src/vcs/GitVcsDriverCore.test.ts#L3419-L3453
  - https://github.com/goat-si/goat/commit/b84f15c03a4ecbe54956d62bac97bbb4a9d588ec
  - https://github.com/goat-si/goat/blob/b84f15c03a4ecbe54956d62bac97bbb4a9d588ec/apps/server/src/vcs/GitVcsDriverCore.test.ts#L4022-L4048
  - https://github.com/goat-si/goat/blob/b84f15c03a4ecbe54956d62bac97bbb4a9d588ec/apps/server/src/vcs/GitVcsDriverCore.ts#L4030-L4036
ontology:
  affects: [env-windows, runtime-node]
  invokes: [command-git]
  caused_by: [mechanism-git-worktree-junction-removal]
  related_to: [case:junction-empty-print-name]
---

# Git worktree removal on Windows can follow or leave directory junctions

## Symptom

OBSERVED: GOAT's later change states that Git for Windows before 2.54 follows junctions during worktree removal and deletes their targets, while later versions leave junctions and their parent folders behind. Its regression test checks that an external sentinel survives its own removal implementation. An earlier test explicitly simulates Git returning success while leaving junctions; it is not a recorded native Git run. Neither source provides a captured Windows reproduction or identifies exact tested Git builds.

## Repro

Use a disposable Windows machine and a scratch directory; the external sentinel below may be deleted. With Git for Windows installed, in PowerShell:

```powershell
$base = Join-Path $env:TEMP ("junction-repro-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path "$base\repo", "$base\outside" -Force | Out-Null
Set-Content "$base\outside\keep.txt" 'disposable sentinel'
git -C "$base\repo" init
git -C "$base\repo" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -m init
git -C "$base\repo" worktree add -b test-junction "$base\linked"
cmd /c mklink /J "$base\linked\shared" "$base\outside"
git --version
git -C "$base\repo" worktree remove --force "$base\linked"
Test-Path "$base\outside\keep.txt"
Test-Path "$base\linked"
```

Compare the sentinel and worktree paths after removal; behavior can vary by Git build. This sketch has not been independently run.

## Cause

INFERRED from the source comments: Git's Windows recursive worktree cleanup handles directory junctions differently across versions, either traversing a junction or leaving its entry behind. This is a cleanup issue, distinct from the malformed print-name lookup in `junction-empty-print-name`.

## Workaround

Protect external targets and check Git's version and behavior in a disposable fixture. GOAT's later implementation checks worktree registration, locks, modified or untracked content and submodules before using a junction-safe Node removal and asking Git to unregister the missing worktree. Preserve Git's refusal conditions and do not recursively follow links; forced removal can discard work. The earlier approach unlinked remaining links and removed only empty directories after Git reported success, preserving ordinary files, but cannot prevent target damage if Git has already followed a junction.

## Verification note

The source comments and regression tests report or simulate the behavior. No Windows reproduction was run for this draft; the version boundary and proposed repro require independent verification.
