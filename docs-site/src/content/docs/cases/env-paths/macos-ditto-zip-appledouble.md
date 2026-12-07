---
title: "ditto ZIP archives can contain AppleDouble entries that fail artifact verification"
description: "OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble . entries; the commit reports a real ditto check."
fp: {"id":"macos-ditto-zip-appledouble","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@8002558e0a"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-macos-ditto-zip-appledouble","label":"macos ditto zip appledouble"}],"mechanisms":[{"id":"mechanism-macos-ditto-zip-appledouble","label":"macos ditto zip appledouble"}],"fixes":[{"id":"workaround-macos-ditto-zip-appledouble","label":"macos ditto zip appledouble"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8002558e0a6ed00608f04638067cfed0f94b939e","label":"goat-si/goat@8002558e0a"},{"url":"https://github.com/goat-si/goat/blob/8002558e0a6ed00608f04638067cfed0f94b939e/scripts/release/package-mac-release.ts#L32-L36","label":"goat-si/goat: scripts/release/package-mac-release.ts"}],"summary":"OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble . entries; the commit reports a real ditto check.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-ditto-zip-appledouble.md","related":[]}
---

## Symptom

OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble ._ entries; the commit reports a real ditto check.

## Repro

Not run: add an extended attribute to a file, archive it with ditto -c -k, then inspect the ZIP listing for ._ metadata entries.

## Cause

ditto can package extended attributes and resource forks as AppleDouble sidecar entries. A verifier that rejects those entries will reject the archive even when ordinary files are present.

## Workaround

Where metadata is not required, use ditto -c -k --norsrc --noextattr --noacl --keepParent and verify the resulting artifact. These flags discard metadata; check that the intended distribution does not need it.

## Sources

- [goat-si/goat@8002558e0a](https://github.com/goat-si/goat/commit/8002558e0a6ed00608f04638067cfed0f94b939e)
- [goat-si/goat: scripts/release/package-mac-release.ts](https://github.com/goat-si/goat/blob/8002558e0a6ed00608f04638067cfed0f94b939e/scripts/release/package-mac-release.ts#L32-L36)
