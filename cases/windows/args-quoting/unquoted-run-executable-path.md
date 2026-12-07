---
id: unquoted-run-executable-path
title: "An unquoted Windows Run entry makes an executable path with spaces ambiguous"
category: args-quoting
versions: "both"
failure: misleading-error
context: [interactive, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/b0b884b2c940ed80de3e47256bb2f878882679c1
  - https://github.com/lidge-jun/opencodex/blob/b0b884b2c940ed80de3e47256bb2f878882679c1/desktop/src-tauri/src/windows_autostart_command.rs#L1-L22
  - https://github.com/lidge-jun/opencodex/blob/b0b884b2c940ed80de3e47256bb2f878882679c1/desktop/src-tauri/src/login_autostart.rs#L10-L28
  - https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw
ontology:
  affects: [env-windows, env-win32-api]
  invokes: [command-start-process]
  manifests_as: [error-ambiguous-executable-path]
  caused_by: [mechanism-unquoted-executable-command-line]
  mitigated_by: [workaround-quote-executable-path]
  related_to: [case:backslash-quote-ends-span]
---

# An unquoted Windows Run entry makes an executable path with spaces ambiguous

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
