---
id: electron-chrome-sandbox-setuid-root
title: "an Electron app can fail to start when its Linux sandbox helper lacks its expected permissions"
category: permissions
os: [linux]
failure: hard-error
context: [ci, script]
source: first-party
repro: historical
verified_on:
  - "linux not-observed · commit reports refusal without a recorded failing run"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/1c5ba436e40b9011b86a357c1bdfbcda799bcaa3
  - https://github.com/LilMGenius/show-me-the-env/blob/1c5ba436e40b9011b86a357c1bdfbcda799bcaa3/test/cases/architecture-evidence.mjs#L80-L90
ontology:
  affects: [env-linux, runtime-electron]
  manifests_as: [error-electron-sandbox-startup-failure]
  caused_by: [mechanism-electron-sandbox-helper-permissions]
  mitigated_by: [workaround-install-electron-sandbox-helper]
---

# an Electron app can fail to start when its Linux sandbox helper lacks its expected permissions

## Symptom

The commit reports Electron refusing to start in an Ubuntu guest and adds setup for a root-owned setuid sandbox helper.

## Repro

Not rerun here. Launch the affected unpackaged Electron build in a Linux guest where its `chrome-sandbox` helper is present but lacks the expected ownership and mode. Available sandbox mechanisms and distribution policies affect the result.

## Cause

INFERRED: in this guest the setuid sandbox path required a root-owned helper with the setuid bit; copying the build without installation did not provide that setup.

## Workaround

Use the distribution's trusted Electron package installation or, where appropriate and authorized, configure the trusted helper with root ownership and mode 4755 as in the cited setup. Setuid has security consequences: use only a trusted, correctly installed helper. Other hosts may support a different sandbox mechanism.
