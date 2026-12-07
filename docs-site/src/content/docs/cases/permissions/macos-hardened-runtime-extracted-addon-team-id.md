---
title: "Hardened runtime can reject a native addon extracted with a different Team ID"
description: "OBSERVED on macOS 26 arm64: a hardened Bun standalone sidecar could not load its embedded keychain native binding. The PR reports a Team ID mismatch at dlopen; its reproduction reported Cannot find native binding with…"
fp: {"id":"macos-hardened-runtime-extracted-addon-team-id","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26 arm64 · lidge-jun/opencodex#6163"],"failure":"hard-error","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-library-validation-rejected","label":"library validation rejected"}],"mechanisms":[{"id":"mechanism-hardened-runtime-library-validation","label":"hardened runtime library validation"}],"fixes":[{"id":"workaround-disable-library-validation","label":"disable library validation"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/6163","label":"lidge-jun/opencodex#6163"}],"summary":"OBSERVED on macOS 26 arm64: a hardened Bun standalone sidecar could not load its embedded keychain native binding. The PR reports a Team ID mismatch at dlopen; its reproduction reported Cannot find native binding with…","fixAnchor":"workaround","src":"cases/macos/permissions/macos-hardened-runtime-extracted-addon-team-id.md","related":[]}
---

## Symptom

OBSERVED on macOS 26 arm64: a hardened Bun standalone sidecar could not load its embedded keychain native binding. The PR reports a Team ID mismatch at `dlopen`; its reproduction reported `Cannot find native binding` with the previous entitlements.

## Repro

Build a Bun standalone executable embedding a native addon, sign it with hardened runtime, then load the addon from a scratch directory. In the reported reproduction the old entitlement set failed and the revised set loaded the binding; not rerun here. A separate missing embedded dependency can produce a similar error.

## Cause

Bun extracts the embedded addon to a temporary file before loading it. Hardened runtime library validation rejects the extracted non-platform library when its Team ID differs from the signed process.

## Workaround

The experimental PR added `com.apple.security.cs.disable-library-validation` and reported that the binding loaded. The author subsequently withdrew that shared entitlement as too broad, and the PR was closed in favor of #6161. It weakens library validation for both the app and sidecar; do not treat it as the accepted fix. A separately signed addon and matching release signatures are an alternative under investigation; the PR did not verify an installed Developer ID signed app.

## Sources

- [lidge-jun/opencodex#6163](https://github.com/lidge-jun/opencodex/pull/6163)
