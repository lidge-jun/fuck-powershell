---
id: test-path-finds-distro-tool
title: "a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux"
category: ci-agents
os: [linux]
failure: hard-error
context: [ci, agent]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat#4168"
refs:
  - https://github.com/goat-si/goat/pull/4168
  - https://github.com/goat-si/goat/commit/75aaee31eedc753de79a4ec7d831244523a6041c
  - https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L5-L8
  - https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L238-L246
  - https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host/tests/forge_wiring/cli_credentials.rs#L30-L40
ontology:
  affects: [env-linux]
  invokes: [command-gh]
  manifests_as: [error-assertion-mismatch]
  caused_by: [mechanism-test-path-includes-system-dirs]
  mitigated_by: [workaround-hermetic-test-path]
---

# a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux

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
