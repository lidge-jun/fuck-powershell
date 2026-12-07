---
id: apple-silicon-x64-needs-rosetta
title: "An Intel macOS app cannot launch on Apple Silicon without Rosetta"
category: versions
os: [macos]
applies:
  arch: [arm64]
failure: hard-error
context: [script, ci]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#2106"
refs:
  - https://github.com/goat-si/goat/pull/2106
  - https://github.com/goat-si/goat/commit/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6
  - https://github.com/goat-si/goat/blob/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6/.github/workflows/goat-nightly.yml#L600-L608
ontology:
  affects: [env-macos]
  manifests_as: [error-architecture-translation-unavailable]
  caused_by: [mechanism-apple-silicon-intel-translation]
  mitigated_by: [workaround-match-macos-binary-architecture]
---

# An Intel macOS app cannot launch on Apple Silicon without Rosetta

## Symptom

OBSERVED: the linked PR reports that a nightly run failed to launch an x64 app on an Apple Silicon runner without Rosetta, with `electron.launch: spawn Unknown system error -86` (EBADARCH).

## Repro

Not run here. Attempt to launch an x86_64-only macOS app on an Apple Silicon system without Rosetta installed; the outcome depends on the OS and installation state.

## Cause

Apple Silicon runs Intel code through Rosetta translation. A native arm64 binary does not need that translation.

## Workaround

Use the arm64 or universal app, install Rosetta where appropriate, or run the Intel launch check on an Intel runner. The workflow skips its x64 launch on the arm64 runner; that leaves the skipped launch untested there.
