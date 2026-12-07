---
title: "cmd reports a missing command as exit 9009 instead of a spawn error"
description: "A program checking for an external CLI handles direct spawn's ENOENT, yet its Windows shell invocation reaches the normal exit handler instead. A missing command can surface as cmd's exit 9009 and an error message, so…"
fp: {"id":"cmd-command-not-found-exit-9009","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-exit-code-propagation","label":"exit code propagation"}],"fixes":[{"id":"workaround-absolute-spawn","label":"absolute spawn"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/42ea7cfae16dd55eb004314781403386cd6965dc","label":"goat-si/goat@42ea7cfae1"},{"url":"https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/processRunner.ts#L40-L44","label":"goat-si/goat: apps/server/src/processRunner.ts"},{"url":"https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/provider/providerSnapshot.ts#L40-L58","label":"goat-si/goat: apps/server/src/provider/providerSnapshot.ts"},{"url":"https://nodejs.org/api/child_process.html","label":"nodejs.org/api/child_process.html"}],"summary":"A program checking for an external CLI handles direct spawn's ENOENT, yet its Windows shell invocation reaches the normal exit handler instead. A missing command can surface as cmd's exit 9009 and an error message, so…","fixAnchor":"workaround","src":"cases/windows/exit-codes/cmd-command-not-found-exit-9009.md","related":[{"id":"exit-code-vs-dollar-q","category":"exit-codes","title":"$? lies about native commands; check $LASTEXITCODE","os":["windows"]},{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"start-process-null-exitcode","category":"exit-codes","title":"a missing Start-Process exit code can turn a failed child into apparent success","os":["windows"]},{"id":"explorer-exits-one","category":"exit-codes","title":"explorer.exe returns 1 on success — your spawn wrapper calls it failure","os":["windows"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@42ea7cfae1](https://github.com/goat-si/goat/commit/42ea7cfae16dd55eb004314781403386cd6965dc)
- [goat-si/goat: apps/server/src/processRunner.ts](https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/processRunner.ts#L40-L44)
- [goat-si/goat: apps/server/src/provider/providerSnapshot.ts](https://github.com/goat-si/goat/blob/42ea7cfae16dd55eb004314781403386cd6965dc/apps/server/src/provider/providerSnapshot.ts#L40-L58)
- [nodejs.org/api/child_process.html](https://nodejs.org/api/child_process.html)
