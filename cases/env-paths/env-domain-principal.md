---
id: env-domain-principal
title: "$env:USERDOMAIN is not your identity"
category: env-paths
versions: "both"
failure: hard-error
context: [script]
source: first-party
repro: verified
refs:
  - https://github.com/lidge-jun/opencodex/blob/main/src/lib/windows-secret-acl.ts
  - https://github.com/goat-si/goat/pull/4167
  - https://github.com/goat-si/goat/blob/15171dec31311039e82affdb1acca11ef65e4cc3/crates/goat2-host-kit/src/staging.rs#L20-L35
  - https://github.com/lidge-jun/opencodex/commit/972ed0ed38242d4275c6f9e1a1af676143bd79b3
  - https://github.com/lidge-jun/opencodex/commit/fca2cd71277fef1af373881692823b4f496da6c4
ontology:
  affects: [runtime-node, runtime-rust, shell-powershell-51, shell-pwsh-7, env-windows]
  invokes: [command-icacls]
  manifests_as: [error-account-sid-mapping]
  caused_by: [mechanism-env-derived-identity]
  mitigated_by: [workaround-sid-principal]
---

# $env:USERDOMAIN is not your identity

## Symptom

An ACL/permissions script builds a principal as `"$env:USERDOMAIN\$env:USERNAME"`
and passes it to `icacls`. It works on the dev machine, then fails on a renamed
computer, a Microsoft-account login, or an AzureAD-joined machine: icacls cannot
resolve the principal, the grant fails, and if the code fails closed, the whole
feature dies.

## Repro

```powershell
# On a workgroup (non-domain) machine:
$env:USERDOMAIN          # -> COMPUTERNAME, not a domain
# Microsoft-account login: local profile name != account name
icacls secret.txt /grant "$env:USERDOMAIN\$env:USERNAME:(R)"
# -> "No mapping between account names and security IDs was done."
```

## Cause

`USERDOMAIN` is always set — on a workgroup machine it silently holds the computer
name, so `domain ? "domain\user" : user` fallbacks never fire. Both variables are
also plain environment values, writable by whatever launched the process, which
makes them attacker-influenceable in a permissions path.

## Workaround

Use the SID, which is what the token actually carries and which icacls accepts
directly:

```powershell
$sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value
icacls secret.txt /grant "*${sid}:(R)"
```

The referenced production fix replaced the env-derived principal with the current
token's SID for exactly the failure modes above.

## GOAT 2 occurrence (2026-12-07)

GOAT 2's host made its private staging folders (client tokens, keys) owner-only with
`icacls <dir> /inheritance:r /grant:r %USERDOMAIN%\%USERNAME%:(OI)(CI)F`. Where that
name maps to no SID (a renamed account, some Microsoft or Entra accounts, a
scheduled-task environment), staging failed. Because the grant ran after the
inheritance was removed, a failed grant could also leave the folder with no entry at
all (`icacls-inheritance-r-empty-dacl`).

PR #4167 (merged as `15171dec31`) drops both the environment lookup and `icacls`. It
writes the owner-only descriptor in one `SetSecurityInfo` call (the token's SID as
owner, a protected DACL, one OI|CI full-access entry) and reads it back before
trusting it. NOT RUN: the PR's PC1 check with `USERDOMAIN=NO-SUCH-DOMAIN` (fail
before, pass after) is still listed as pending in its public record.
