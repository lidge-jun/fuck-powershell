---
id: winget-already-installed-nonzero
title: "winget install can return a nonzero status when the package is already installed"
category: exit-codes
versions: "both"
failure: misleading-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/4e0cd112c45c21fd0e9f0cca8a1f172fb039592e
  - https://github.com/LilMGenius/show-me-the-env/blob/4e0cd112c45c21fd0e9f0cca8a1f172fb039592e/src/lists.mjs#L243-L253
  - https://github.com/LilMGenius/show-me-the-env/blob/4e0cd112c45c21fd0e9f0cca8a1f172fb039592e/src/lists.mjs#L281-L285
  - https://github.com/LilMGenius/show-me-the-env/blob/4e0cd112c45c21fd0e9f0cca8a1f172fb039592e/src/lists.mjs#L558-L562
  - https://github.com/LilMGenius/show-me-the-env/blob/4e0cd112c45c21fd0e9f0cca8a1f172fb039592e/test/package-lists.test.mjs#L118-L119
ontology:
  affects: [env-windows]
  invokes: [command-winget]
  manifests_as: [error-exit-code-leak]
  caused_by: [mechanism-winget-update-not-applicable]
  mitigated_by: [workaround-verify-winget-installed-state]
  related_to: [case:explorer-exits-one, case:session-path-stale]
---

# winget install can return a nonzero status when the package is already installed

## Symptom

An idempotent setup reports an install failure even though the desired package is
already present. OBSERVED: the commit records three runtimes on a clean Windows
guest for which `winget install` returned `0x8A15002B`. Its source identifies that
status as `UPDATE_NOT_APPLICABLE` when the package is present and nothing newer
is available. The report does not name those three runtimes or the winget version.

## Repro

The guest observation above is recorded in the commit; the test in that commit
uses a simulated winget. The following is an INFERRED reproduction. `winget install`
can upgrade or install software and accepts agreements, so run it only in a disposable
VM or guest with winget and a current package from the winget source. Choose
the exact ID of a package already installed on the machine:

```powershell
$id = 'OpenJS.NodeJS' # replace with an installed exact winget package ID
winget install --id $id --exact --source winget --accept-package-agreements --accept-source-agreements --disable-interactivity
$code = $LASTEXITCODE
'0x{0:X8}' -f ([long]$code -band 0xffffffffL)
winget list --id $id --exact --source winget --accept-source-agreements --disable-interactivity
```

The result depends on the installed version, source and package; this command
does not promise the status for every installed package. The list query provides
separate evidence of presence.

## Cause

The recorded status describes an inapplicable update, while the caller is asking
whether the desired package is present. INFERRED: a wrapper that maps every
nonzero install result to an unmet desired state conflates those two questions.
This is a winget-specific result, not a general rule that nonzero means success.

## Workaround

For an install whose goal is presence, recognize this specific status and check
the exact package and source with `winget list` before declaring the goal met.
The cited implementation accepts that status and then confirms presence; it also
checks list when export omits an installed package. Treat other errors as errors,
and if a particular version is required, verify that version separately: an
inapplicable update alone does not prove the desired version is installed.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
