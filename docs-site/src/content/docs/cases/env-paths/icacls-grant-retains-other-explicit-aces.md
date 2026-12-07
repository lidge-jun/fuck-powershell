---
title: "An icacls grant for the current user leaves other explicit grants in place"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "icacls grant retains other explicit aces"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#icacls-retains-explicit-aces">icacls-retains-explicit-aces</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">icacls retains explicit aces</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">replace verify dacl</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/860d0def36ecc85ad6039da340a593322459b8e9>
- <https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L1-L11>
- <https://github.com/goat-si/goat/blob/860d0def36ecc85ad6039da340a593322459b8e9/crates/goat2-host-kit/src/owner_acl.rs#L234-L272>
- <https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls>
