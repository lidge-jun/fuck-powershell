---
title: "a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux"
description: "Tests that prove \"a tool outside PATH is found in an install folder\" pass on macOS and fail on a Linux machine: the code under test found the real gh before the fake one. OBSERVED in GOAT 2's post-merge Linux run of…"
fp: {"id":"test-path-finds-distro-tool","category":"ci-agents","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat#4168"],"failure":"hard-error","context":["ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-gh","label":"gh"}],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-test-path-includes-system-dirs","label":"test path includes system dirs"}],"fixes":[{"id":"workaround-hermetic-test-path","label":"hermetic test path"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4168","label":"goat-si/goat#4168"},{"url":"https://github.com/goat-si/goat/commit/75aaee31eedc753de79a4ec7d831244523a6041c","label":"goat-si/goat@75aaee31ee"},{"url":"https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L5-L8","label":"goat-si/goat: crates/goat2-host-forge/src/forge/cli_credentials_tests.rs"},{"url":"https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L238-L246","label":"goat-si/goat: crates/goat2-host-forge/src/forge/cli_credentials_tests.rs"},{"url":"https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host/tests/forge_wiring/cli_credentials.rs#L30-L40","label":"goat-si/goat: crates/goat2-host/tests/forge_wiring/cli_credentials.rs"}],"summary":"Tests that prove \"a tool outside PATH is found in an install folder\" pass on macOS and fail on a Linux machine: the code under test found the real gh before the fake one. OBSERVED in GOAT 2's post-merge Linux run of…","fixAnchor":"workaround","src":"cases/linux/ci-agents/test-path-finds-distro-tool.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]},{"id":"windows-socket-reset-discards-replies","category":"streams","title":"Closing a Windows Unix socket with unread input can discard replies","os":["windows"]}]}
---

## Symptom

Tests that prove "a tool outside PATH is found in an install folder" pass on macOS and fail on a
Linux machine: the code under test found the real `gh` before the fake one. OBSERVED in GOAT 2's
post-merge Linux run of #4148 (two forge tests failed on the Linux host "lidge"; the distro version
is not recorded).

## Repro

```rust
// meant to model launchd's PATH, which has no gh
env.insert("PATH", "/usr/bin:/bin:/usr/sbin:/sbin");
// on Ubuntu/Debian with the gh package installed, /usr/bin/gh exists: discovery stops there
```

## Cause

A PATH copied from a service manager is a realistic production value, not an empty one. On many
Linux machines the distro package installs the very tool under test into `/usr/bin`, so the test's
"tool is not on PATH" premise is false there. The same risk exists on any OS whose system folders
hold the tool (INFERRED for macOS and Windows; observed on Linux).

## Workaround

- Give the code under test a PATH that holds no real tools, e.g. a nonexistent folder.
- Let the fake set its own PATH for the system tools it needs (`PATH=/usr/bin:/bin:$PATH` at the
  top of a shell fake), so an empty PATH for the code under test does not break the fake.

## Sources

- [goat-si/goat#4168](https://github.com/goat-si/goat/pull/4168)
- [goat-si/goat@75aaee31ee](https://github.com/goat-si/goat/commit/75aaee31eedc753de79a4ec7d831244523a6041c)
- [goat-si/goat: crates/goat2-host-forge/src/forge/cli_credentials_tests.rs](https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L5-L8)
- [goat-si/goat: crates/goat2-host-forge/src/forge/cli_credentials_tests.rs](https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L238-L246)
- [goat-si/goat: crates/goat2-host/tests/forge_wiring/cli_credentials.rs](https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host/tests/forge_wiring/cli_credentials.rs#L30-L40)
