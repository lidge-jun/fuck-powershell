---
id: macos-disclaimed-executable-external-volume-hang
title: "A self-responsible executable on an external volume can hang before main"
category: permissions
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · goat-si/goat@3bcf86d82ed392d3a20734431cc43fd217e490a4 (lane summary without raw probe)"
refs:
  - https://github.com/goat-si/goat/commit/3bcf86d82ed392d3a20734431cc43fd217e490a4
  - https://github.com/goat-si/goat/blob/3bcf86d82ed392d3a20734431cc43fd217e490a4/docs/lanes/goat2_p0_cua_privacy.md#L55-L66
ontology:
  affects: [env-macos]
  caused_by: [mechanism-tcc-responsible-process]
  mitigated_by: [workaround-internal-executable-location]
---

# A self-responsible executable on an external volume can hang before main

## Symptom

A December 5 macmini lane summary reports that a self-responsible bare executable on an external volume hung in dyld before `main`, while the same probe on the internal disk exited normally. The raw run and trace are unavailable; the reported removable-volume privacy check is INFERRED. The OS version was not recorded.

## Repro

The lane summary describes a probe using `posix_spawn` with `responsibility_spawnattrs_setdisclaim`, and compares a bare executable on `/Volumes/GOAT2` to the same executable on internal storage. It reports that the internal child was its own responsible process. The exact probe source and raw trace were not found; the measurement was not rerun here.

## Cause

INFERRED: the follow-up attributes the stall to a removable-volume TCC check for the self-responsible executable. The cited lane record does not provide the underlying trace, so the mechanism and comparison need independent verification.

## Workaround

The lane summary reports that the internal-disk control started successfully. Consider placing the self-responsible executable on an internal disk as a candidate workaround and separately account for privacy checks when it accesses protected folders. This control does not establish that all external-volume launches will hang.
