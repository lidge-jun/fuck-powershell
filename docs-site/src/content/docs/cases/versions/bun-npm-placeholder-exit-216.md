---
title: "an npm-installed Bun executable can exist before postinstall makes it runnable"
description: "A Windows service finds its bundled bun.exe during an in-place npm update but cannot launch it yet. The OpenCodex commit reports exit 216 and an interactive modal \"Unsupported 16-Bit Application\" dialog when the…"
fp: {"id":"bun-npm-placeholder-exit-216","category":"versions","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","script","interactive"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-npm","label":"npm"}],"failsAs":[{"id":"error-bun-placeholder-exit-216","label":"bun placeholder exit 216"}],"mechanisms":[{"id":"mechanism-bun-npm-postinstall-placeholder","label":"bun npm postinstall placeholder"}],"fixes":[{"id":"workaround-wait-for-bun-postinstall","label":"wait for bun postinstall"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7","label":"lidge-jun/opencodex@21aed9fee9"},{"url":"https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L106-L119","label":"lidge-jun/opencodex: src/service/windows-taskxml.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L124-L140","label":"lidge-jun/opencodex: src/service/windows-taskxml.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/lib/bun-binary-validator.mjs#L1-L16","label":"lidge-jun/opencodex: src/lib/bun-binary-validator.mjs"},{"url":"https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/tests/windows/windows-service-wrappers.test.ts#L258-L279","label":"lidge-jun/opencodex: tests/windows/windows-service-wrappers.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/package.json#L80-L85","label":"lidge-jun/opencodex: package.json"}],"summary":"A Windows service finds its bundled bun.exe during an in-place npm update but cannot launch it yet. The OpenCodex commit reports exit 216 and an interactive modal \"Unsupported 16-Bit Application\" dialog when the…","fixAnchor":"workaround","src":"cases/windows/versions/bun-npm-placeholder-exit-216.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex@21aed9fee9](https://github.com/lidge-jun/opencodex/commit/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7)
- [lidge-jun/opencodex: src/service/windows-taskxml.ts](https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L106-L119)
- [lidge-jun/opencodex: src/service/windows-taskxml.ts](https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/service/windows-taskxml.ts#L124-L140)
- [lidge-jun/opencodex: src/lib/bun-binary-validator.mjs](https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/src/lib/bun-binary-validator.mjs#L1-L16)
- [lidge-jun/opencodex: tests/windows/windows-service-wrappers.test.ts](https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/tests/windows/windows-service-wrappers.test.ts#L258-L279)
- [lidge-jun/opencodex: package.json](https://github.com/lidge-jun/opencodex/blob/21aed9fee9e8df0ea6c47c411dadeb41bcec0ba7/package.json#L80-L85)
