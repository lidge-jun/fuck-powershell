---
title: "An Intel macOS app cannot launch on Apple Silicon without Rosetta"
description: "OBSERVED: the linked PR reports that a nightly run failed to launch an x64 app on an Apple Silicon runner without Rosetta, with electron.launch: spawn Unknown system error -86 (EBADARCH)."
fp: {"id":"apple-silicon-x64-needs-rosetta","category":"versions","os":["macos"],"versions":null,"applies":{"arch":["arm64"]},"appliesSummary":"macos · arch arm64","verifiedOn":["macos version-unrecorded · goat-si/goat#2106"],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-architecture-translation-unavailable","label":"architecture translation unavailable"}],"mechanisms":[{"id":"mechanism-apple-silicon-intel-translation","label":"apple silicon intel translation"}],"fixes":[{"id":"workaround-match-macos-binary-architecture","label":"match macos binary architecture"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/2106","label":"goat-si/goat#2106"},{"url":"https://github.com/goat-si/goat/commit/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6","label":"goat-si/goat@f34d365eef"},{"url":"https://github.com/goat-si/goat/blob/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6/.github/workflows/goat-nightly.yml#L600-L608","label":"goat-si/goat: .github/workflows/goat-nightly.yml"}],"summary":"OBSERVED: the linked PR reports that a nightly run failed to launch an x64 app on an Apple Silicon runner without Rosetta, with electron.launch: spawn Unknown system error -86 (EBADARCH).","fixAnchor":"workaround","src":"cases/macos/versions/apple-silicon-x64-needs-rosetta.md","related":[]}
---

## Symptom

OBSERVED: the linked PR reports that a nightly run failed to launch an x64 app on an Apple Silicon runner without Rosetta, with `electron.launch: spawn Unknown system error -86` (EBADARCH).

## Repro

Not run here. Attempt to launch an x86_64-only macOS app on an Apple Silicon system without Rosetta installed; the outcome depends on the OS and installation state.

## Cause

Apple Silicon runs Intel code through Rosetta translation. A native arm64 binary does not need that translation.

## Workaround

Use the arm64 or universal app, install Rosetta where appropriate, or run the Intel launch check on an Intel runner. The workflow skips its x64 launch on the arm64 runner; that leaves the skipped launch untested there.

## Sources

- [goat-si/goat#2106](https://github.com/goat-si/goat/pull/2106)
- [goat-si/goat@f34d365eef](https://github.com/goat-si/goat/commit/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6)
- [goat-si/goat: .github/workflows/goat-nightly.yml](https://github.com/goat-si/goat/blob/f34d365eef0d82b2bf1258ac3279fc2aa3a831e6/.github/workflows/goat-nightly.yml#L600-L608)
