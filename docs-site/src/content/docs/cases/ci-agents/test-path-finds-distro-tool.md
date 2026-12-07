---
title: "a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux"
description: "ci-agents landmine — hard-error (linux)"
sidebar:
  label: "test PATH finds distro tool"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#test-path-includes-system-dirs">test-path-includes-system-dirs</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux version-unrecorded · goat-si/goat#4168</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">ASSERTION MISMATCH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">test path includes system dirs</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">hermetic test path</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/pull/4168>
- <https://github.com/goat-si/goat/commit/75aaee31eedc753de79a4ec7d831244523a6041c>
- <https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L5-L8>
- <https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host-forge/src/forge/cli_credentials_tests.rs#L238-L246>
- <https://github.com/goat-si/goat/blob/75aaee31eedc753de79a4ec7d831244523a6041c/crates/goat2-host/tests/forge_wiring/cli_credentials.rs#L30-L40>
