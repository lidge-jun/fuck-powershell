---
id: macos-nested-code-signing
title: "unsigned nested native addons can cause macOS notarization to reject an app"
category: permissions
os: [macos]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex@11782eedc3"
refs:
  - https://github.com/lidge-jun/opencodex/pull/6271
  - https://github.com/lidge-jun/opencodex/commit/11782eedc3758d90c037244ab1cf36f17a286ccc
  - https://github.com/lidge-jun/opencodex/blob/11782eedc3758d90c037244ab1cf36f17a286ccc/.github/workflows/release.yml#L416-L445
ontology:
  affects: [env-macos]
  manifests_as: [error-notarization-rejected]
  caused_by: [mechanism-nested-native-code-signing]
  mitigated_by: [workaround-sign-nested-native-code]
---

# unsigned nested native addons can cause macOS notarization to reject an app

## Symptom

OBSERVED: PR #6271 records a failed preview release notarization run because packaged native keyring addons lacked a Developer ID signature and secure timestamp.

## Repro

Not rerun here. Package a macOS app containing unsigned or ad-hoc signed native Mach-O addons under Resources and submit it for Apple notarization. The precise rejection depends on the actual bundle and signing state.

## Cause

INFERRED: signing the enclosing application does not necessarily sign native code in arbitrary resource locations. Notarization evaluates the nested executable code as well.

## Workaround

Before packaging, sign each native addon with the release Developer ID, hardened runtime and secure timestamp, then verify each signature. Sign and verify the enclosing bundle as part of the normal release pipeline.
