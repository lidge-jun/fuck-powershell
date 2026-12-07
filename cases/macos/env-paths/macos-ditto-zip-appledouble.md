---
id: macos-ditto-zip-appledouble
title: "ditto ZIP archives can contain AppleDouble entries that fail artifact verification"
category: env-paths
os: [macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@8002558e0a"
refs:
  - https://github.com/goat-si/goat/commit/8002558e0a6ed00608f04638067cfed0f94b939e
  - https://github.com/goat-si/goat/blob/8002558e0a6ed00608f04638067cfed0f94b939e/scripts/release/package-mac-release.ts#L32-L36
ontology:
  affects: [env-macos]
  manifests_as: [error-macos-ditto-zip-appledouble]
  caused_by: [mechanism-macos-ditto-zip-appledouble]
  mitigated_by: [workaround-macos-ditto-zip-appledouble]
---

# ditto ZIP archives can contain AppleDouble entries that fail artifact verification

## Symptom

OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble ._ entries; the commit reports a real ditto check.

## Repro

Not run: add an extended attribute to a file, archive it with ditto -c -k, then inspect the ZIP listing for ._ metadata entries.

## Cause

ditto can package extended attributes and resource forks as AppleDouble sidecar entries. A verifier that rejects those entries will reject the archive even when ordinary files are present.

## Workaround

Where metadata is not required, use ditto -c -k --norsrc --noextattr --noacl --keepParent and verify the resulting artifact. These flags discard metadata; check that the intended distribution does not need it.
