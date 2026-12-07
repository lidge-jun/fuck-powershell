---
title: "A handled $LASTEXITCODE still fails your CI step"
description: "A shell: pwsh GitHub Actions step runs a native command whose non-zero exit is EXPECTED (e.g. schtasks /query returning 1 because the task was already deleted — which is success for an uninstall check). The script…"
fp: {"id":"pwsh-leaks-lastexitcode","category":"exit-codes","os":["windows","macos","linux"],"versions":"7.x","applies":{"shell":["pwsh"],"env":["ci"]},"appliesSummary":"windows · macos · linux · shell pwsh · env ci","verifiedOn":["macos not-observed · GitHub documents the pwsh runner wrapper for all platforms","linux not-observed · GitHub documents the pwsh runner wrapper for all platforms"],"failure":"misleading-error","context":["ci"],"source":"first-party","repro":"verified","affects":[{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-exit-code-leak","label":"exit code leak"}],"mechanisms":[{"id":"mechanism-exit-code-propagation","label":"exit code propagation"}],"fixes":[{"id":"workaround-explicit-exit-zero","label":"explicit exit zero"}],"unsafe":[],"refs":[{"url":"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference","label":"docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference"},{"url":"https://github.com/github/docs/blob/main/data/reusables/actions/supported-shells.md","label":"github/docs: data/reusables/actions/supported-shells.md"},{"url":"https://github.com/lidge-jun/opencodex/commit/d0b5989b7986c22e8539bf82544cfeb9bfebbe8c","label":"lidge-jun/opencodex@d0b5989b79"}],"summary":"A shell: pwsh GitHub Actions step runs a native command whose non-zero exit is EXPECTED (e.g. schtasks /query returning 1 because the task was already deleted — which is success for an uninstall check). The script…","fixAnchor":"workaround","src":"cases/cross-platform/exit-codes/pwsh-leaks-lastexitcode.md","related":[{"id":"explorer-exits-one","category":"exit-codes","title":"explorer.exe returns 1 on success — your spawn wrapper calls it failure","os":["windows"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]},{"id":"exit-code-vs-dollar-q","category":"exit-codes","title":"$? lies about native commands; check $LASTEXITCODE","os":["windows"]},{"id":"start-process-null-exitcode","category":"exit-codes","title":"a missing Start-Process exit code can turn a failed child into apparent success","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]}]}
---

## Symptom

A `shell: pwsh` GitHub Actions step runs a native command whose non-zero exit is
EXPECTED (e.g. `schtasks /query` returning 1 because the task was already
deleted — which is success for an uninstall check). The script handles the code
correctly, prints the right message... and the step still fails red.

## Repro

```yaml
- shell: pwsh
  run: |
    schtasks /query /tn "gone-task" 2>$null
    if ($LASTEXITCODE -ne 0) { Write-Host "task removed - OK" }
    # step exits 1 anyway: the last native exit code leaks into the step result
```

INFERRED: On macOS and Linux, a GitHub Actions `pwsh` step using a native command available on that platform can encounter the same handled-status failure; `schtasks` is Windows-specific. GitHub documents `pwsh` for all platforms and the runner’s appended exit-code check.

## Cause

The pwsh process exit code defaults to the LAST native command's exit code when
the script ends without an explicit `exit`. Actions' `shell: pwsh` wrapper
surfaces that as step failure — even though your logic already consumed and
handled the value. This is distinct from exit-code-vs-dollar-q ($? lying): here
you READ `$LASTEXITCODE` correctly and it still leaks.

## Workaround

- End the script (or the expected-failure branch) with an explicit `exit 0`.
- Treat every `shell: pwsh` step whose last statement is a native command as
  suspect; make the final exit explicit.

## Sources

- [docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference)
- [github/docs: data/reusables/actions/supported-shells.md](https://github.com/github/docs/blob/main/data/reusables/actions/supported-shells.md)
- [lidge-jun/opencodex@d0b5989b79](https://github.com/lidge-jun/opencodex/commit/d0b5989b7986c22e8539bf82544cfeb9bfebbe8c)
