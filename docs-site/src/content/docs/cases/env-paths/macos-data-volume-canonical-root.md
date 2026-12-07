---
title: "A canonical Data volume alias bypasses a lexical forbidden-root check"
description: "OBSERVED: a macOS sandbox forbidden-root test failed when /home canonicalized to /System/Volumes/Data/home, which was absent from the literal forbidden-root list. This could allow a root the guard intended to reject."
fp: {"id":"macos-data-volume-canonical-root","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@590accc479"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-macos-data-volume-alias","label":"macos data volume alias"}],"fixes":[{"id":"workaround-map-data-volume-roots","label":"map data volume roots"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/590accc479c5a0e4ca0f609e6724b00913290491","label":"goat-si/goat@590accc479"},{"url":"https://github.com/goat-si/goat/blob/590accc479c5a0e4ca0f609e6724b00913290491/crates/goat2-sandbox/src/macos.rs#L275-L295","label":"goat-si/goat: crates/goat2-sandbox/src/macos.rs"}],"summary":"OBSERVED: a macOS sandbox forbidden-root test failed when /home canonicalized to /System/Volumes/Data/home, which was absent from the literal forbidden-root list. This could allow a root the guard intended to reject.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-data-volume-canonical-root.md","related":[]}
---

## Symptom

OBSERVED: a macOS sandbox forbidden-root test failed when `/home` canonicalized to `/System/Volumes/Data/home`, which was absent from the literal forbidden-root list. This could allow a root the guard intended to reject.

## Repro

On the affected macOS setup, canonicalize `/home` and compare the result with the literal `/home`; feed that result to a guard that checks only exact root spellings. This procedure was not rerun here; the observed result is reported in the fix commit.

## Cause

The Data volume alias changes the string used for a root comparison. INFERRED: lexical equality alone cannot identify both spellings as the same protected root.

## Workaround

The fix maps a component-boundary `/System/Volumes/Data` prefix back to the corresponding root spelling before checking the forbidden list. Preserve boundary checks so similarly prefixed names are not treated as the volume root.

## Sources

- [goat-si/goat@590accc479](https://github.com/goat-si/goat/commit/590accc479c5a0e4ca0f609e6724b00913290491)
- [goat-si/goat: crates/goat2-sandbox/src/macos.rs](https://github.com/goat-si/goat/blob/590accc479c5a0e4ca0f609e6724b00913290491/crates/goat2-sandbox/src/macos.rs#L275-L295)
