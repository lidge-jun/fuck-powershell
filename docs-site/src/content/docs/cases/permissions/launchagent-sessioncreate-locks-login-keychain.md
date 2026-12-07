---
title: "A new LaunchAgent security session can see the login Keychain as locked"
description: "OBSERVED: a Mac Studio release runner passed its signing preflight in Terminal but failed Keychain, codesign and notary checks when started as a LaunchAgent with SessionCreate=true."
fp: {"id":"launchagent-sessioncreate-locks-login-keychain","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#70"],"failure":"hard-error","context":["agent","ci"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-keychain-locked","label":"keychain locked"}],"mechanisms":[{"id":"mechanism-launchagent-security-session","label":"launchagent security session"}],"fixes":[{"id":"workaround-use-login-security-session","label":"use login security session"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/70","label":"goat-si/goat#70"},{"url":"https://github.com/goat-si/goat/commit/6ac09ae3e19975aed0122f166dd039b968c0e999","label":"goat-si/goat@6ac09ae3e1"},{"url":"https://github.com/goat-si/goat/blob/6ac09ae3e19975aed0122f166dd039b968c0e999/scripts/goat-mac-runner/install-runner.sh#L96-L107","label":"goat-si/goat: scripts/goat-mac-runner/install-runner.sh"}],"summary":"OBSERVED: a Mac Studio release runner passed its signing preflight in Terminal but failed Keychain, codesign and notary checks when started as a LaunchAgent with SessionCreate=true.","fixAnchor":"workaround","src":"cases/macos/permissions/launchagent-sessioncreate-locks-login-keychain.md","related":[]}
---

## Symptom

OBSERVED: a Mac Studio release runner passed its signing preflight in Terminal but failed Keychain, codesign and notary checks when started as a LaunchAgent with `SessionCreate=true`.

## Repro

In the logged-in GUI session, run the same Keychain, signing and notary preflight as a LaunchAgent first with `SessionCreate=true`, then without that key. The reported first run failed three checks and the second reported ready; not rerun here.

## Cause

The key creates a separate security session in which the runner's login Keychain read as locked. An interactive Terminal test therefore did not represent the agent's credential context.

## Workaround

The runner installer booted out the loaded agent, removed `SessionCreate` from its plist and restarted it in the logged-in GUI session. Verify the service state and signing preflight in the agent itself; changing session isolation affects the service's security context.

## Sources

- [goat-si/goat#70](https://github.com/goat-si/goat/pull/70)
- [goat-si/goat@6ac09ae3e1](https://github.com/goat-si/goat/commit/6ac09ae3e19975aed0122f166dd039b968c0e999)
- [goat-si/goat: scripts/goat-mac-runner/install-runner.sh](https://github.com/goat-si/goat/blob/6ac09ae3e19975aed0122f166dd039b968c0e999/scripts/goat-mac-runner/install-runner.sh#L96-L107)
