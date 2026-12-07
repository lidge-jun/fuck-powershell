---
id: macos-hardened-runtime-extracted-addon-team-id
title: "Hardened runtime can reject a native addon extracted with a different Team ID"
category: permissions
os: [macos]
failure: hard-error
context: [agent, interactive]
source: first-party
repro: verified
verified_on:
  - "macos 26 arm64 · lidge-jun/opencodex#6163"
refs:
  - https://github.com/lidge-jun/opencodex/pull/6163
ontology:
  affects: [env-macos, runtime-bun]
  manifests_as: [error-library-validation-rejected]
  caused_by: [mechanism-hardened-runtime-library-validation]
  mitigated_by: [workaround-disable-library-validation]
---

# Hardened runtime can reject a native addon extracted with a different Team ID

## Symptom

OBSERVED on macOS 26 arm64: a hardened Bun standalone sidecar could not load its embedded keychain native binding. The PR reports a Team ID mismatch at `dlopen`; its reproduction reported `Cannot find native binding` with the previous entitlements.

## Repro

Build a Bun standalone executable embedding a native addon, sign it with hardened runtime, then load the addon from a scratch directory. In the reported reproduction the old entitlement set failed and the revised set loaded the binding; not rerun here. A separate missing embedded dependency can produce a similar error.

## Cause

Bun extracts the embedded addon to a temporary file before loading it. Hardened runtime library validation rejects the extracted non-platform library when its Team ID differs from the signed process.

## Workaround

The experimental PR added `com.apple.security.cs.disable-library-validation` and reported that the binding loaded. The author subsequently withdrew that shared entitlement as too broad, and the PR was closed in favor of #6161. It weakens library validation for both the app and sidecar; do not treat it as the accepted fix. A separately signed addon and matching release signatures are an alternative under investigation; the PR did not verify an installed Developer ID signed app.
