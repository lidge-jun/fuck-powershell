---
title: "unsigned nested native addons can cause macOS notarization to reject an app"
description: "OBSERVED: PR #6271 records a failed preview release notarization run because packaged native keyring addons lacked a Developer ID signature and secure timestamp."
fp: {"id":"macos-nested-code-signing","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@11782eedc3"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-notarization-rejected","label":"notarization rejected"}],"mechanisms":[{"id":"mechanism-nested-native-code-signing","label":"nested native code signing"}],"fixes":[{"id":"workaround-sign-nested-native-code","label":"sign nested native code"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/6271","label":"lidge-jun/opencodex#6271"},{"url":"https://github.com/lidge-jun/opencodex/commit/11782eedc3758d90c037244ab1cf36f17a286ccc","label":"lidge-jun/opencodex@11782eedc3"},{"url":"https://github.com/lidge-jun/opencodex/blob/11782eedc3758d90c037244ab1cf36f17a286ccc/.github/workflows/release.yml#L416-L445","label":"lidge-jun/opencodex: .github/workflows/release.yml"}],"summary":"OBSERVED: PR #6271 records a failed preview release notarization run because packaged native keyring addons lacked a Developer ID signature and secure timestamp.","fixAnchor":"workaround","src":"cases/macos/permissions/macos-nested-code-signing.md","related":[]}
---

## Symptom

OBSERVED: PR #6271 records a failed preview release notarization run because packaged native keyring addons lacked a Developer ID signature and secure timestamp.

## Repro

Not rerun here. Package a macOS app containing unsigned or ad-hoc signed native Mach-O addons under Resources and submit it for Apple notarization. The precise rejection depends on the actual bundle and signing state.

## Cause

INFERRED: signing the enclosing application does not necessarily sign native code in arbitrary resource locations. Notarization evaluates the nested executable code as well.

## Workaround

Before packaging, sign each native addon with the release Developer ID, hardened runtime and secure timestamp, then verify each signature. Sign and verify the enclosing bundle as part of the normal release pipeline.

## Sources

- [lidge-jun/opencodex#6271](https://github.com/lidge-jun/opencodex/pull/6271)
- [lidge-jun/opencodex@11782eedc3](https://github.com/lidge-jun/opencodex/commit/11782eedc3758d90c037244ab1cf36f17a286ccc)
- [lidge-jun/opencodex: .github/workflows/release.yml](https://github.com/lidge-jun/opencodex/blob/11782eedc3758d90c037244ab1cf36f17a286ccc/.github/workflows/release.yml#L416-L445)
