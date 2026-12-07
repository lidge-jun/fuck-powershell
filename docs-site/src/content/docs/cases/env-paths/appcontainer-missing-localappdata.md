---
title: "a minimal AppContainer environment can omit LOCALAPPDATA"
description: "OBSERVED: the commit reports that after profile registration CreateProcessW failed with ERRORENVVARNOTFOUND (203) with a minimal environment. It attributes the failure to missing LOCALAPPDATA."
fp: {"id":"appcontainer-missing-localappdata","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-envvar-not-found","label":"envvar not found"}],"mechanisms":[{"id":"mechanism-appcontainer-missing-localappdata","label":"appcontainer missing localappdata"}],"fixes":[{"id":"workaround-forward-windows-bootstrap-env","label":"forward windows bootstrap env"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4","label":"goat-si/goat@8cb485e35f"},{"url":"https://github.com/goat-si/goat/blob/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4/crates/goat2-host-screen/src/screen/win_sandbox.rs#L35-L62","label":"goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs"}],"summary":"OBSERVED: the commit reports that after profile registration CreateProcessW failed with ERRORENVVARNOTFOUND (203) with a minimal environment. It attributes the failure to missing LOCALAPPDATA.","fixAnchor":"workaround","src":"cases/windows/env-paths/appcontainer-missing-localappdata.md","related":[]}
---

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

## Sources

- [goat-si/goat@8cb485e35f](https://github.com/goat-si/goat/commit/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4)
- [goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs](https://github.com/goat-si/goat/blob/8cb485e35f368b3a8b2f2ae6899a1640f467cfc4/crates/goat2-host-screen/src/screen/win_sandbox.rs#L35-L62)
