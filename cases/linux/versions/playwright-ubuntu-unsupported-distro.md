---
id: playwright-ubuntu-unsupported-distro
title: "A newer Ubuntu runner can be unrecognized by the pinned Playwright release"
category: versions
os: [linux]
applies:
  distro: [ubuntu]
  arch: [x64]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 26.04 x64 · goat-si/goat#371"
refs:
  - https://github.com/goat-si/goat/pull/371
ontology:
  affects: [env-linux]
  manifests_as: [error-playwright-unsupported-platform]
  caused_by: [mechanism-playwright-platform-table]
---

# A newer Ubuntu runner can be unrecognized by the pinned Playwright release

## Symptom

OBSERVED: on Ubuntu 26.04 x64 CI runners, Playwright 1.60's Chromium installation failed with `Playwright does not support chromium-headless-shell on ubuntu26.04-x64`. Browser test jobs failed before their tests could run.

## Repro

On the affected runner with Playwright 1.60 installed, run its Chromium headless-shell installation (`playwright install --only-shell chromium`). The original CI jobs failed; this draft did not rerun them.

## Cause

The runner's detected platform was not supported by that Playwright release's platform selection. A newer distribution can arrive before an older pinned tool knows its platform identifier; this does not by itself prove a browser binary cannot run there.

## Workaround

The cited change sets `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64` consistently for install and test steps. It also retains an `ldd` check for missing system libraries; a platform override is not proof that the selected binary is compatible. Upgrade Playwright when an appropriately tested release supports the host.
