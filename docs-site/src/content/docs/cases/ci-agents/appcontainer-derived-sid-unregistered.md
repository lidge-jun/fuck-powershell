---
title: "a derived AppContainer SID alone can fail process creation"
description: "OBSERVED: the commit reports CreateProcessW with SECURITYCAPABILITIES failed with os error 2 after deriving a SID without registering a profile. GOAT surfaced helperunavailable or a timeout. A Windows test is described…"
fp: {"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-appcontainer-profile-unregistered","label":"appcontainer profile unregistered"}],"fixes":[{"id":"workaround-appcontainer-create-profile","label":"appcontainer create profile"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/23f865ae8f5921fff8f8f63999b553da970fb886","label":"goat-si/goat@23f865ae8f"},{"url":"https://github.com/goat-si/goat/blob/23f865ae8f5921fff8f8f63999b553da970fb886/crates/goat2-host-screen/src/screen/win_sandbox.rs#L482-L510","label":"goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs"}],"summary":"OBSERVED: the commit reports CreateProcessW with SECURITYCAPABILITIES failed with os error 2 after deriving a SID without registering a profile. GOAT surfaced helperunavailable or a timeout. A Windows test is described…","fixAnchor":"workaround","src":"cases/windows/ci-agents/appcontainer-derived-sid-unregistered.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"linux-proc-self-exe-survives-unlink","category":"processes","title":"A deleted running test binary cannot be relaunched by its old pathname","os":["linux"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@23f865ae8f](https://github.com/goat-si/goat/commit/23f865ae8f5921fff8f8f63999b553da970fb886)
- [goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs](https://github.com/goat-si/goat/blob/23f865ae8f5921fff8f8f63999b553da970fb886/crates/goat2-host-screen/src/screen/win_sandbox.rs#L482-L510)
