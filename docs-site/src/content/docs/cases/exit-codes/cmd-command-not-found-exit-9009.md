---
title: "cmd reports a missing command as exit 9009 instead of a spawn error"
description: "exit-codes landmine — misleading-error (both)"
sidebar:
  label: "CMD command not found exit 9009"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#exit-code-propagation">exit-code-propagation</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">node, cmd, windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">COMMAND NOT RECOGNIZED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">exit code propagation</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">absolute spawn</span></span></div></div>

## Symptom

A program checking for an external CLI handles direct spawn's ENOENT, yet its Windows shell invocation reaches the normal exit handler instead. A missing command can surface as cmd's exit 9009 and an error message, so the caller may report a generic failed command instead of an unavailable CLI.

OBSERVED in the GOAT change: the Windows classifier checks `code === 9009` or stderr matching `is not recognized as an internal or external command`, and the provider check converts that result into an ENOENT-shaped error. The commit title says it detects a missing command when checking provider CLIs; it does not include a captured Windows run.

## Repro

On Windows with Node installed, run in PowerShell. The deliberately nonexistent name must not be on PATH.

```powershell
node -e 'const {spawnSync}=require("node:child_process"); const n="fpx_missing_command_76219"; for (const shell of [false,true]) { const r=spawnSync(n,[],{shell,encoding:"utf8"}); console.log({shell, error:r.error?.code, status:r.status, stderr:r.stderr}); }'
```

INFERRED: direct spawn reports an ENOENT error; the shell launch starts cmd and reports status 9009 with a command-not-recognized message. The wording depends on Windows language. This standalone example has not been run on Windows.

## Cause

The direct process creation fails when the executable cannot be located. With `shell: true`, the process created is the shell; cmd then attempts command resolution and exits with a status and stderr. The caller must inspect the completed shell process, not only the spawn error.

A 9009 status alone is not proof that the intended executable was absent: a launched program can itself return that code, and the related WindowsApps Python stub does so. Shell scripts can also fail on a nested command. Preserve stderr and context rather than discarding the original failure.

## Workaround

Where possible, resolve and directly execute a trusted native executable and handle its spawn error. If a shell is necessary, treat 9009 or a recognizable diagnostic as evidence to investigate, retaining the raw status and stderr; confirm the target with an appropriate resolution or functional probe before declaring it missing. GOAT's classifier uses the broader heuristic; its ENOENT-shaped result is a translation, not a native spawn error.

## Verification note

NOT RUN: Windows reproduction. The commit shows the classifier and integration, not an observed standalone execution. The repro and outcome are inferred from the mechanism.

## Refs

- <https://github.com/goat-si/goat/commit/42ea7cfae16dd55eb004314781403386cd6965dc>
- <https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/processRunner.ts#L40-L44>
- <https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/provider/providerSnapshot.ts#L40-L58>
- <https://nodejs.org/api/child_process.html>
