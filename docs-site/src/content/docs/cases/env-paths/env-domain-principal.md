---
title: "$env:USERDOMAIN is not your identity"
description: "An ACL/permissions script builds a principal as \"$env:USERDOMAIN\\$env:USERNAME\" and passes it to icacls. It works on the dev machine, then fails on a renamed computer, a Microsoft-account login, or an AzureAD-joined…"
fp: {"id":"env-domain-principal","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-icacls","label":"icacls"}],"failsAs":[{"id":"error-account-sid-mapping","label":"account sid mapping"}],"mechanisms":[{"id":"mechanism-env-derived-identity","label":"env derived identity"}],"fixes":[{"id":"workaround-sid-principal","label":"sid principal"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/blob/main/src/lib/windows-secret-acl.ts","label":"lidge-jun/opencodex: src/lib/windows-secret-acl.ts"},{"url":"https://github.com/goat-si/goat/pull/4167","label":"goat-si/goat#4167"},{"url":"https://github.com/goat-si/goat/blob/15171dec31311039e82affdb1acca11ef65e4cc3/crates/goat2-host-kit/src/staging.rs#L20-L35","label":"goat-si/goat: crates/goat2-host-kit/src/staging.rs"},{"url":"https://github.com/lidge-jun/opencodex/commit/972ed0ed38242d4275c6f9e1a1af676143bd79b3","label":"lidge-jun/opencodex@972ed0ed38"},{"url":"https://github.com/lidge-jun/opencodex/commit/fca2cd71277fef1af373881692823b4f496da6c4","label":"lidge-jun/opencodex@fca2cd7127"}],"summary":"An ACL/permissions script builds a principal as \"$env:USERDOMAIN\\$env:USERNAME\" and passes it to icacls. It works on the dev machine, then fails on a renamed computer, a Microsoft-account login, or an AzureAD-joined…","fixAnchor":"workaround","src":"cases/windows/env-paths/env-domain-principal.md","related":[{"id":"wslenv-shared-with-host","category":"env-paths","title":"WSLENV is shared with the Windows side by design, so the env var everyone reaches for to detect WSL cannot detect it","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex: src/lib/windows-secret-acl.ts](https://github.com/lidge-jun/opencodex/blob/main/src/lib/windows-secret-acl.ts)
- [goat-si/goat#4167](https://github.com/goat-si/goat/pull/4167)
- [goat-si/goat: crates/goat2-host-kit/src/staging.rs](https://github.com/goat-si/goat/blob/15171dec31311039e82affdb1acca11ef65e4cc3/crates/goat2-host-kit/src/staging.rs#L20-L35)
- [lidge-jun/opencodex@972ed0ed38](https://github.com/lidge-jun/opencodex/commit/972ed0ed38242d4275c6f9e1a1af676143bd79b3)
- [lidge-jun/opencodex@fca2cd7127](https://github.com/lidge-jun/opencodex/commit/fca2cd71277fef1af373881692823b4f496da6c4)
