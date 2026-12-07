---
title: "a derived AppContainer SID alone can fail process creation"
description: "ci-agents landmine — hard-error (both)"
sidebar:
  label: "appcontainer derived sid unregistered"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#appcontainer-profile-unregistered">appcontainer-profile-unregistered</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">appcontainer profile unregistered</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">appcontainer create profile</span></span></div></div>

## Symptom

OBSERVED: the commit reports CreateProcessW with SECURITY_CAPABILITIES failed with os error 2 after deriving a SID without registering a profile. GOAT surfaced helper_unavailable or a timeout. A Windows test is described as red before profile creation.

## Repro

INFERRED recipe, not run: on Windows with Rust and Windows API bindings derive a SID for a fresh AppContainer name with DeriveAppContainerSidFromAppContainerName. Set it in SECURITY_CAPABILITIES using PROC_THREAD_ATTRIBUTE_SECURITY_CAPABILITIES, and call CreateProcessW on a Windows executable with EXTENDED_STARTUPINFO_PRESENT and an environment including SystemRoot and LOCALAPPDATA. Record the result and GetLastError. Register a fresh profile using CreateAppContainerProfile, repeat with its SID and equivalent settings, close the process handles and delete the profile.

## Cause

Deriving a SID and registering a profile are distinct operations. The project attributes error 2 to using a SID without a registered profile in its launch configuration.

## Workaround

Create a unique AppContainer profile before launching, use its SID, and delete it after child processes exit. Handle creation and cleanup errors explicitly.

## Verification note

No Windows reproduction was run. The commit reports the failure; the standalone comparison is unverified. A later commit reports a separate environment failure. Windows and PowerShell versions were not recorded.

## Refs

- <https://github.com/goat-si/goat/commit/23f865ae8f5921fff8f8f63999b553da970fb886>
- <https://github.com/goat-si/goat/blob/23f865ae8f5921fff8f8f63999b553da970fb886/crates/goat2-host-screen/src/screen/win_sandbox.rs#L482-L510>
