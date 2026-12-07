---
id: launchagent-sessioncreate-locks-login-keychain
title: "A new LaunchAgent security session can see the login Keychain as locked"
category: permissions
os: [macos]
failure: hard-error
context: [agent, ci]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#70"
refs:
  - https://github.com/goat-si/goat/pull/70
  - https://github.com/goat-si/goat/commit/6ac09ae3e19975aed0122f166dd039b968c0e999
  - https://github.com/goat-si/goat/blob/6ac09ae3e19975aed0122f166dd039b968c0e999/scripts/goat-mac-runner/install-runner.sh#L96-L107
ontology:
  affects: [env-macos]
  manifests_as: [error-keychain-locked]
  caused_by: [mechanism-launchagent-security-session]
  mitigated_by: [workaround-use-login-security-session]
---

# A new LaunchAgent security session can see the login Keychain as locked

## Symptom

OBSERVED: a Mac Studio release runner passed its signing preflight in Terminal but failed Keychain, codesign and notary checks when started as a LaunchAgent with `SessionCreate=true`.

## Repro

In the logged-in GUI session, run the same Keychain, signing and notary preflight as a LaunchAgent first with `SessionCreate=true`, then without that key. The reported first run failed three checks and the second reported ready; not rerun here.

## Cause

The key creates a separate security session in which the runner's login Keychain read as locked. An interactive Terminal test therefore did not represent the agent's credential context.

## Workaround

The runner installer booted out the loaded agent, removed `SessionCreate` from its plist and restarted it in the logged-in GUI session. Verify the service state and signing preflight in the agent itself; changing session isolation affects the service's security context.
