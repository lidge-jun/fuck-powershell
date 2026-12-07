---
title: "irm | iex cannot pass parameters — your -Switch goes to iex, not the script"
description: "Docs advertise irm https://x/install.ps1 | iex -SomeOption and users report the option does nothing — or iex errors about an unknown parameter. The streamed installer always runs with defaults."
fp: {"id":"piped-iex-drops-params","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["interactive","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-iex","label":"iex"},{"id":"command-irm","label":"irm"}],"failsAs":[{"id":"error-parameterbinding","label":"parameterbinding"}],"mechanisms":[{"id":"mechanism-iex-session","label":"iex session"}],"fixes":[{"id":"workaround-download-then-file","label":"download then file"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/0851921ae0b3ab382c2546b24e5aa67b0d163b37","label":"lidge-jun/cli-jaw@0851921ae0"}],"summary":"Docs advertise irm https://x/install.ps1 | iex -SomeOption and users report the option does nothing — or iex errors about an unknown parameter. The streamed installer always runs with defaults.","fixAnchor":"workaround","src":"cases/windows/args-quoting/piped-iex-drops-params.md","related":[{"id":"irm-iex-kills-host","category":"exit-codes","title":"exit 1 inside irm | iex kills the user's terminal","os":["windows"]},{"id":"curl-alias","category":"aliases","title":"curl silently becomes Invoke-WebRequest","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]},{"id":"english-and-not-separator","category":"args-quoting","title":"The English word 'and' is not a statement separator","os":["windows"]},{"id":"utf8-bom-still-breaks-grep","category":"encoding","title":"the recommended fix still breaks anchored grep - Out-File -Encoding utf8 writes a BOM, and utf8NoBOM does not exist on 5.1","os":["windows"]}]}
---

## Symptom

Docs advertise `irm https://x/install.ps1 | iex -SomeOption` and users report
the option does nothing — or `iex` errors about an unknown parameter. The
streamed installer always runs with defaults.

## Repro

```powershell
irm https://example.com/install.ps1 | iex -BootstrapDependencies
# Invoke-Expression : A parameter cannot be found that matches parameter name
# 'BootstrapDependencies'. (iex has no such parameter — and no way to forward one)
```

## Cause

`Invoke-Expression` evaluates a STRING. It has no mechanism to bind parameters
into the script it evaluates; anything after `iex` is an argument to iex
itself. The pipe-to-iex distribution form structurally cannot accept options.

## Workaround

- Parameterized installs must download then invoke:
  `irm url -OutFile i.ps1; powershell -File i.ps1 -SomeOption` (mind
  execution-policy-file-block).
- Or read options from env vars inside the script (`$env:INSTALL_OPTS`), which
  survive the iex form. The referenced commit removed the misleading flagged
  one-liner and pinned a contract test that iex takes no installer parameters.

## Sources

- [lidge-jun/cli-jaw@0851921ae0](https://github.com/lidge-jun/cli-jaw/commit/0851921ae0b3ab382c2546b24e5aa67b0d163b37)
