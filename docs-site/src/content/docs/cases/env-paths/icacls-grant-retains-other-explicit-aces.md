---
title: "An icacls grant for the current user leaves other explicit grants in place"
description: "A script hardens a previously used secrets directory by removing inheritance and replacing the current user's grant. The command can succeed while a separate explicit grant to another principal remains; a secret stored…"
fp: {"id":"icacls-grant-retains-other-explicit-aces","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-icacls","label":"icacls"}],"failsAs":[],"mechanisms":[{"id":"mechanism-icacls-retains-explicit-aces","label":"icacls retains explicit aces"}],"fixes":[{"id":"workaround-replace-verify-dacl","label":"replace verify dacl"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/860d0def36ecc85ad6039da340a593322459b8e9","label":"goat-si/goat@860d0def36"},{"url":"https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L1-L11","label":"goat-si/goat: crates/goat2-host-kit/src/owner_acl.rs"},{"url":"https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L234-L272","label":"goat-si/goat: crates/goat2-host-kit/src/owner_acl.rs"},{"url":"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls","label":"learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls"}],"summary":"A script hardens a previously used secrets directory by removing inheritance and replacing the current user's grant. The command can succeed while a separate explicit grant to another principal remains; a secret stored…","fixAnchor":"workaround","src":"cases/windows/env-paths/icacls-grant-retains-other-explicit-aces.md","related":[]}
---

## Symptom

A script hardens a previously used secrets directory by removing inheritance and replacing the current user's grant. The command can succeed while a separate explicit grant to another principal remains; a secret stored there may be accessible more broadly than intended.

OBSERVED: GOAT's source states that a reopened folder keeps explicit grants for other accounts when only a user grant and inheritance removal are applied. Its Windows test adds an explicit Everyone grant and checks that the replacement DACL removes it. The commit does not record an actual secret exposure.

## Repro

On Windows PowerShell, use a disposable directory on an ACL-capable filesystem and a non-sensitive test file. This sketch has not been independently run in this lane.

```powershell
$dir = Join-Path $env:TEMP ('acl-demo-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $dir | Out-Null
$sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value
icacls $dir /grant '*S-1-1-0:(R)'
icacls $dir /grant:r "*$($sid):(F)" /inheritance:r
icacls $dir
```

Inspect the DACL: the explicit Everyone (`S-1-1-0`, possibly displayed as a localized name) grant is expected to remain. This tests the ACL entries, not actual effective access for any particular account. Remove the disposable directory after inspection.

## Cause

`/inheritance:r` removes inherited ACEs, not explicit ones. `/grant:r` replaces previously granted explicit permissions for the specified SID; it does not remove grants to other SIDs. INFERRED: a successful command therefore cannot establish an owner-only DACL on an existing directory with unknown explicit entries.

## Workaround

Define the required principals, replace the DACL with a protected DACL that contains exactly the intended entries, and read back and verify the owner and DACL before storing sensitive data. GOAT uses Windows security APIs for a single-user DACL and refuses operation on a failed set or verification. Account for service and recovery access where required; review existing children separately. An empty DACL and a null DACL have very different consequences.

## Verification note

The cited test exercises adding and removing an explicit Everyone grant using the new implementation; it does not run the standalone icacls sequence above. No Windows reproduction was run in this drafting lane. PowerShell version is not implicated by the cited Windows ACL behavior.

## Sources

- [goat-si/goat@860d0def36](https://github.com/goat-si/goat/commit/860d0def36ecc85ad6039da340a593322459b8e9)
- [goat-si/goat: crates/goat2-host-kit/src/owner_acl.rs](https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L1-L11)
- [goat-si/goat: crates/goat2-host-kit/src/owner_acl.rs](https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L234-L272)
- [learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls)
