---
id: macos-data-volume-canonical-root
title: "A canonical Data volume alias bypasses a lexical forbidden-root check"
category: env-paths
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@590accc479"
refs:
  - https://github.com/goat-si/goat/commit/590accc479c5a0e4ca0f609e6724b00913290491
  - https://github.com/goat-si/goat/blob/590accc479c5a0e4ca0f609e6724b00913290491/crates/goat2-sandbox/src/macos.rs#L275-L295
ontology:
  affects: [env-macos]
  caused_by: [mechanism-macos-data-volume-alias]
  mitigated_by: [workaround-map-data-volume-roots]
---

# A canonical Data volume alias bypasses a lexical forbidden-root check

## Symptom

OBSERVED: a macOS sandbox forbidden-root test failed when `/home` canonicalized to `/System/Volumes/Data/home`, which was absent from the literal forbidden-root list. This could allow a root the guard intended to reject.

## Repro

On the affected macOS setup, canonicalize `/home` and compare the result with the literal `/home`; feed that result to a guard that checks only exact root spellings. This procedure was not rerun here; the observed result is reported in the fix commit.

## Cause

The Data volume alias changes the string used for a root comparison. INFERRED: lexical equality alone cannot identify both spellings as the same protected root.

## Workaround

The fix maps a component-boundary `/System/Volumes/Data` prefix back to the corresponding root spelling before checking the forbidden list. Preserve boundary checks so similarly prefixed names are not treated as the volume root.
