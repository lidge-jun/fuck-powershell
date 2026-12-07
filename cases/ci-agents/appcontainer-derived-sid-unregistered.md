---
id: appcontainer-derived-sid-unregistered
title: "a derived AppContainer SID alone can fail process creation"
category: ci-agents
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/23f865ae8f5921fff8f8f63999b553da970fb886
  - https://github.com/goat-si/goat/blob/23f865ae8f5921fff8f8f63999b553da970fb886/crates/goat2-host-screen/src/screen/win_sandbox.rs#L482-L510
ontology:
  affects: [env-windows, env-win32-api, runtime-rust]
  invokes: []
  manifests_as: [error-enoent]
  caused_by: [mechanism-appcontainer-profile-unregistered]
  mitigated_by: [workaround-appcontainer-create-profile]
  unsafe_fix: []
  related_to: [case:appcontainer-missing-localappdata]
---

# a derived AppContainer SID alone can fail process creation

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
