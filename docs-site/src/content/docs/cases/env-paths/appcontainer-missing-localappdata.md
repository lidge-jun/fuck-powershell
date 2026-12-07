---
title: "a minimal AppContainer environment can omit LOCALAPPDATA"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "appcontainer missing localappdata"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#appcontainer-missing-localappdata">appcontainer-missing-localappdata</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENVVAR NOT FOUND</span></div><div class="row"><span class="k">Mechanism</span><span class="v">appcontainer missing localappdata</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">forward windows bootstrap env</span></span></div></div>

## Symptom

OBSERVED: the commit reports that after profile registration CreateProcessW failed with ERROR_ENVVAR_NOT_FOUND (203) with a minimal environment. It attributes the failure to missing LOCALAPPDATA.

## Repro

INFERRED recipe, not run: on Windows with Rust and Windows API bindings, register a unique AppContainer profile and launch an executable with CreateProcessW, EXTENDED_STARTUPINFO_PRESENT, the profile SID in PROC_THREAD_ATTRIBUTE_SECURITY_CAPABILITIES, and a replacement Unicode environment containing only SystemRoot. Record GetLastError. Repeat with LOCALAPPDATA set to the container folder from GetAppContainerFolderPath; use a sorted, double-NUL-terminated block and CREATE_UNICODE_ENVIRONMENT. Close handles and delete the profile.

## Cause

An explicitly supplied environment replaces inheritance. The source attributes error 203 in this particular AppContainer configuration to the missing variable; it does not establish that every Windows launch needs LOCALAPPDATA.

## Workaround

Include LOCALAPPDATA in the replacement environment for this launch. The project uses the container folder and sets TEMP and TMP to a private subdirectory; test folder access and the complete launch configuration.

## Verification note

No Windows reproduction was run. The commit reports the failure; the standalone comparison is unverified. Windows and PowerShell versions were not recorded.

## Refs

- <https://github.com/goat-si/goat/commit/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4>
- <https://github.com/goat-si/goat/blob/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4/crates/goat2-host-screen/src/screen/win_sandbox.rs#L35-L62>
