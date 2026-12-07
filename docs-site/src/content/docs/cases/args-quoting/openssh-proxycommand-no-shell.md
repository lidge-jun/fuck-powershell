---
title: "An unquoted OpenSSH host expansion can become extra ProxyCommand arguments"
description: "args-quoting landmine — silent (both)"
sidebar:
  label: "openssh proxycommand no shell"
---

<p class="case-eyebrow">args quoting · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#openssh-proxy-unquoted-expansion">openssh-proxy-unquoted-expansion</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">openssh proxy unquoted expansion</span></div></div>

## Symptom

A proxy program receives extra words as arguments when an SSH alias contains spaces. A word that looks like an option can change how the proxy operates. **OBSERVED:** GOAT's commit says a name with spaces could pass its proxy a `--home` flag; its test supplies already split arguments and checks that a flag after the node is rejected. It does not run OpenSSH.

## Repro

**INFERRED probe:** On Windows with OpenSSH and Node installed, run in PowerShell; everything lives in a new temporary folder:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-sshproxy-" + [guid]::NewGuid().ToString("N")))
$argv = (Join-Path $d 'argv.cjs').Replace('\', '/')
Set-Content -LiteralPath $argv -Value 'console.error(JSON.stringify(process.argv.slice(2))); process.exit(1)'
$node = (Get-Command node).Source.Replace('\', '/')
$cfg = Join-Path $d 'probe-config'
Set-Content -LiteralPath $cfg -Value "Host pen-*`n    ProxyCommand ""$node"" ""$argv"" %n 22"
ssh -F $cfg "pen-a --home elsewhere"
ssh -F $cfg pen-a
Remove-Item -LiteralPath $d -Recurse
```

Inspect the JSON printed on stderr for each call. The proxy intentionally exits without a connection. If the installed client rejects the alias before invoking the proxy, record that result; the proposed split is not established on that version.

## Cause

**OBSERVED:** the test comment attributes the split to Win32 OpenSSH placing the typed host unquoted on the ProxyCommand line and launching without a shell. The Windows builder describes CreateProcessW and Windows command-line parsing. **INFERRED:** whitespace in an unquoted substitution may therefore create separate arguments in the receiving executable. This is distinct from PowerShell reconstructing a native command's arguments.

## Workaround

Treat expanded names as untrusted input. Reject names outside a constrained alias grammar and ensure option parsing cannot consume words after a positional name. Where supported and tested, quote substitutions using the actual receiving program's Windows argument rules. GOAT's Windows fallback kept `%n` unquoted but stopped parsing options after the node; its Unix fallback applies separate shell protections. Do not assume shell quoting rules transfer to Windows OpenSSH.

## Verification note

No Windows reproduction was run in this round. The test simulates the already split vector, not the SSH expansion; accepted host syntax and behavior depend on the installed OpenSSH version. PowerShell version is not specified by the incident.

## Refs

- <https://github.com/goat-si/goat/commit/48309b1e919e53788f066de7fcfc45ddcae904da>
- <https://github.com/goat-si/goat/blob/48309b1e919e53788f066de7fcfc45ddcae904da/apps/pen/internal/cli/pipe_test.go#L209-L224>
- <https://github.com/goat-si/goat/blob/48309b1e919e53788f066de7fcfc45ddcae904da/apps/pen/internal/cli/sshconfig_windows.go#L8-L20>
