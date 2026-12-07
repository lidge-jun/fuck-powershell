---
id: windows-openssh-profile-home
title: "Windows OpenSSH can read a different SSH home from the one a wrapper prepares"
category: env-paths
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/9e7e90e81bd362e4b209af474694593a550a627d
  - https://github.com/goat-si/goat/commit/0267cc6080645f722b32a91c15264d782380e76b
  - https://github.com/goat-si/goat/blob/0267cc6080645f722b32a91c15264d782380e76b/crates/goat2-host-service/src/config.rs#L309-L329
  - https://github.com/goat-si/goat/blob/9e7e90e81bd362e4b209af474694593a550a627d/docs/lanes/goat2_win_ssh_real_openssh.md#L41-L55
ontology:
  affects: [env-windows, runtime-rust]
  caused_by: [mechanism-windows-openssh-profile-home]
  mitigated_by: [workaround-openssh-explicit-paths]
  related_to: [case:homedir-escapes-test-sandbox]
---

# Windows OpenSSH can read a different SSH home from the one a wrapper prepares

## Symptom

OBSERVED: GOAT's review found that its preflight used `HOME` before `USERPROFILE`, while Windows OpenSSH used the account profile. The review states that when they differ, GOAT checks and writes one tree while SSH reads another. The record identifies a potential missed check, not a captured failed connection or exploit.

## Repro

On Windows with the native OpenSSH client, run in PowerShell. This compares diagnostic paths without writing to the real SSH configuration. Use a disposable directory and a host name that need not exist; `-G` prints configuration without connecting.

```powershell
$oldHome = $env:HOME; $oldProfile = $env:USERPROFILE
try {
  $env:HOME = Join-Path $env:TEMP 'ssh-home-override'
  $env:USERPROFILE = Join-Path $env:TEMP 'ssh-profile-override'
  New-Item -ItemType Directory -Force $env:HOME, $env:USERPROFILE | Out-Null
  ssh -G -v example.invalid 2>&1 | Select-String 'config|knownhosts'
  "Wrapper HOME: $env:HOME"
} finally { $env:HOME = $oldHome; $env:USERPROFILE = $oldProfile }
```

Compare the client diagnostics and effective known-hosts paths with the wrapper's chosen directory. Output and availability of diagnostics depend on the OpenSSH build. This sketch has not been run in this lane.

## Cause

The cited GOAT source states that the Windows OpenSSH implementation it inspected gets the token user's SID and looks up `ProfileImagePath` under the Windows ProfileList registry key, instead of reading `HOME` or `USERPROFILE`. GOAT changed its SSH-specific path lookup to match, and refuses to start SSH if it cannot resolve the profile. The source notes that OpenSSH itself falls back to the Windows folder if the registry value is absent.

INFERRED: changing environment variables for a test sandbox alone cannot reliably redirect this native client's default SSH paths; a wrapper using those overrides can prepare or validate the wrong files. Other SSH distributions and versions may differ.

## Workaround

Resolve the account profile in the same way as the OpenSSH build being invoked, and fail clearly if the profile cannot be resolved. Alternatively pass explicit configuration and known-hosts paths with appropriate SSH options, ensuring every relevant path is covered. Do not assume a `HOME` or `USERPROFILE` override redirects the native client.

## Verification note

The cited review and source describe the mismatch; this standalone reproduction has not been independently run on Windows in this drafting lane.
