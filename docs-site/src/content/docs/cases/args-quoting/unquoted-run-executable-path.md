---
title: "An unquoted Windows Run entry makes an executable path with spaces ambiguous"
description: "args-quoting landmine — misleading-error (both)"
sidebar:
  label: "unquoted run executable PATH"
---

<p class="case-eyebrow">args quoting · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">interactive</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#unquoted-executable-command-line">unquoted-executable-command-line</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">AMBIGUOUS EXECUTABLE PATH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">unquoted executable command line</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">quote executable path</span></span></div></div>

## Symptom

OBSERVED: the OpenCodex commit describes its Windows Start at Login registration as an "ambiguous unquoted executable path" and adds a writer that quotes it. It does not report a failed login launch or identify an actual unintended program.

## Repro

The committed string test contrasts the intended form `"C:\Program Files\OpenCodex\opencodex-desktop.exe" --autostart` with the formerly unquoted registration. It checks string construction, not Windows login execution.

INFERRED Windows demonstration: in a disposable test account, copy a harmless executable into a directory with spaces and configure a temporary current-user Run value containing its full path followed by its arguments, first without and then with double quotes around the executable path. Sign out and in for each trial, recording whether the intended program ran, then remove the test Run value and files. The result depends on the actual path and any executable matching an earlier path prefix; do not create a misleading prefix in a shared location.

## Cause

INFERRED: A Run value stores a command line. When a launcher must extract the executable from an unquoted command line, spaces can make several executable prefixes plausible. Microsoft documents that ambiguity for `CreateProcessW` when the application-name parameter is null. The commit does not document the Run launcher's exact internal call, so the documented API behavior explains the risk without proving that specific call chain.

## Workaround

Write a double-quoted executable path, then append separately encoded arguments. For existing startup entries, migrate enabled values carefully and preserve user opt-outs. Where the process API offers a separate application-name parameter, provide the executable explicitly as well.

## Verification note

Native Windows registry and upgrade verification remained required according to the commit. No Windows logon experiment or failure was recorded in this evidence; the demonstration and runtime consequences are hypotheses to verify.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/b0b884b2c940ed80de3e47256bb2f878882679c1>
- <https://github.com/lidge-jun/opencodex/blob/b0b884b2c940ed80de3e47256bb2f878882679c1/desktop/src-tauri/src/windows_autostart_command.rs#L1-L22>
- <https://github.com/lidge-jun/opencodex/blob/b0b884b2c940ed80de3e47256bb2f878882679c1/desktop/src-tauri/src/login_autostart.rs#L10-L28>
- <https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw>
