---
title: "a Bun standalone executable can be killed by macOS code signature validation"
description: "OBSERVED: PR #5559 records a bundled sidecar failing to launch and a crash report showing SIGKILL, Code Signature Invalid, and the CODESIGNING namespace; the signing code describes an \"Invalid Page\" failure."
fp: {"id":"macos-bun-standalone-invalid-signature","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@7f8d5380bf"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-codesign-invalid-page","label":"codesign invalid page"}],"mechanisms":[{"id":"mechanism-bun-payload-invalid-signature","label":"bun payload invalid signature"}],"fixes":[{"id":"workaround-resign-standalone-output","label":"resign standalone output"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/5559","label":"lidge-jun/opencodex#5559"},{"url":"https://github.com/lidge-jun/opencodex/pull/5682","label":"lidge-jun/opencodex#5682"},{"url":"https://github.com/lidge-jun/opencodex/commit/7f8d5380bff64384ca0c2512a20c58d2973d60e7","label":"lidge-jun/opencodex@7f8d5380bf"},{"url":"https://github.com/lidge-jun/opencodex/blob/7f8d5380bff64384ca0c2512a20c58d2973d60e7/desktop/scripts/sidecar-signing.ts#L1-L18","label":"lidge-jun/opencodex: desktop/scripts/sidecar-signing.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/fd0ee5b9d9c59ecdb30d485d90fd3a48cb022e00/scripts/build-standalone.ts#L64-L69","label":"lidge-jun/opencodex: scripts/build-standalone.ts"}],"summary":"OBSERVED: PR #5559 records a bundled sidecar failing to launch and a crash report showing SIGKILL, Code Signature Invalid, and the CODESIGNING namespace; the signing code describes an \"Invalid Page\" failure.","fixAnchor":"workaround","src":"cases/macos/permissions/macos-bun-standalone-invalid-signature.md","related":[]}
---

## Symptom

OBSERVED: PR #5559 records a bundled sidecar failing to launch and a crash report showing SIGKILL, Code Signature Invalid, and the CODESIGNING namespace; the signing code describes an "Invalid Page" failure.

## Repro

Not rerun here. Build a standalone executable using `bun build --compile`, prepare it as a macOS sidecar, then launch it. This is conditional on the generated signature and payload; not every build reproduces the failure.

## Cause

INFERRED: a signature that does not cover the final executable contents fails page validation. A separate standalone build script reports that Bun's ad-hoc linker signature does not always cover the embedded payload.

## Workaround

After the final executable mutation, reseal it with `codesign --force --sign - PATH` for a local ad-hoc build. The cited release process subsequently signs with Developer ID; ad-hoc signing alone is not a notarized distribution signature.

## Sources

- [lidge-jun/opencodex#5559](https://github.com/lidge-jun/opencodex/pull/5559)
- [lidge-jun/opencodex#5682](https://github.com/lidge-jun/opencodex/pull/5682)
- [lidge-jun/opencodex@7f8d5380bf](https://github.com/lidge-jun/opencodex/commit/7f8d5380bff64384ca0c2512a20c58d2973d60e7)
- [lidge-jun/opencodex: desktop/scripts/sidecar-signing.ts](https://github.com/lidge-jun/opencodex/blob/7f8d5380bff64384ca0c2512a20c58d2973d60e7/desktop/scripts/sidecar-signing.ts#L1-L18)
- [lidge-jun/opencodex: scripts/build-standalone.ts](https://github.com/lidge-jun/opencodex/blob/fd0ee5b9d9c59ecdb30d485d90fd3a48cb022e00/scripts/build-standalone.ts#L64-L69)
