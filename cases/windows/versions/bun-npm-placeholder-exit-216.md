---
id: bun-npm-placeholder-exit-216
title: "an npm-installed Bun executable can exist before postinstall makes it runnable"
category: versions
versions: "both"
failure: hard-error
context: [agent, script, interactive]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7
  - https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L106-L119
  - https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L124-L140
  - https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/lib/bun-binary-validator.mjs#L1-L16
  - https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/tests/windows/windows-service-wrappers.test.ts#L258-L279
  - https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/package.json#L80-L85
ontology:
  affects: [env-windows, runtime-bun, runtime-node]
  invokes: [command-npm]
  manifests_as: [error-bun-placeholder-exit-216]
  caused_by: [mechanism-bun-npm-postinstall-placeholder]
  mitigated_by: [workaround-wait-for-bun-postinstall]
  related_to: [case:windowsapps-python3-stub-needs-probe, case:npm-global-install-is-only-shims]
---

# an npm-installed Bun executable can exist before postinstall makes it runnable

## Symptom

A Windows service finds its bundled `bun.exe` during an in-place npm update but cannot launch it yet. The OpenCodex commit reports exit 216 and an interactive modal "Unsupported 16-Bit Application" dialog when the temporary placeholder is executed; the dialog can block the restart loop. Its source describes this behavior; the accompanying test uses a synthetic batch placeholder and does not independently demonstrate the actual dialog.

## Repro

Historical reconstruction, not independently run: on Windows with Node and npm, in a disposable directory install the same Bun package version with its lifecycle scripts disabled:

```powershell
npm install --ignore-scripts bun@1.4.0
Get-Item .\node_modules\bun\bin\bun.exe | Select-Object Length
# Running the placeholder can produce a modal dialog; dismiss it to unblock the process.
& .\node_modules\bun\bin\bun.exe --version
$LASTEXITCODE
```

The pinned OpenCodex dependency is Bun 1.4.0. The source describes a small placeholder at that path until Bun's postinstall supplies the real executable. An in-place update can expose that same intermediate state to a concurrent launcher. If scripts are disabled indefinitely, it may persist. The exact command, binary and dialog behavior have not been independently checked here.

## Cause

The source explains that the npm package initially extracts a small placeholder and postinstall later replaces it with the runtime. **INFERRED:** a concurrent process that checks only file existence can race with this replacement and try to execute the placeholder. The exit and dialog described in the source are a Windows-specific consequence; existence alone does not establish readiness. This differs from the permanent WindowsApps execution alias and from npm's command shims.

## Workaround

Wait for the installation and its lifecycle scripts to finish before starting consumers. OpenCodex uses a package-specific size threshold of 1,000,000 bytes and retries a small or temporarily unreadable file every five seconds; its missing-file path instead attempts backup restore and then exits. Its documented recovery for a persistent placeholder is to reinstall with Bun's install script allowed. Surface a persistent failure to the operator rather than waiting unnoticed. A size gate is a heuristic for this package, not proof that any executable is valid; concurrent replacement can still race a check.

## Verification note

The source commit states the exit and dialog behavior, but the checked Windows test models the placeholder with a `.cmd` file and a simulated replacement. No independent Windows run or actual placeholder execution was checked for this draft.
