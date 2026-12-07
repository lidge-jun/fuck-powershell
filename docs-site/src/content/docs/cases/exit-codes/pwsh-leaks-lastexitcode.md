---
title: "A handled $LASTEXITCODE still fails your CI step"
description: "exit-codes landmine — misleading-error (windows · macos · linux · shell pwsh · env ci)"
sidebar:
  label: "pwsh leaks lastexitcode"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-os">linux</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#exit-code-propagation">exit-code-propagation</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos · linux · shell pwsh · env ci</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos not-observed · GitHub documents the pwsh runner wrapper for all platforms<br>linux not-observed · GitHub documents the pwsh runner wrapper for all platforms</span></div><div class="row"><span class="k">Affects</span><span class="v">pwsh 7, actions runner</span></div><div class="row"><span class="k">Fails as</span><span class="v">EXIT CODE LEAK</span></div><div class="row"><span class="k">Mechanism</span><span class="v">exit code propagation</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">explicit exit zero</span></span></div></div>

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

## Refs

- <https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference>
- <https://github.com/github/docs/blob/main/data/reusables/actions/supported-shells.md>
- <https://github.com/lidge-jun/opencodex/commit/d0b5989b7986c22e8539bf82544cfeb9bfebbe8c>
