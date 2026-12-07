---
title: "Seatbelt can reject a generated profile with a data object over 65535 bytes"
description: "OBSERVED in a macOS proof: a generated profile with about 2,000 read paths was rejected by sandboxinit with data object length ... exceeds maximum (65535). The launcher failed closed."
fp: {"id":"macos-seatbelt-profile-object-limit","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@b27765edf023668c7d4a85f03bc8845222972802"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-seatbelt-object-too-large","label":"seatbelt object too large"}],"mechanisms":[{"id":"mechanism-seatbelt-object-size","label":"seatbelt object size"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/b27765edf023668c7d4a85f03bc8845222972802","label":"goat-si/goat@b27765edf0"},{"url":"https://github.com/goat-si/goat/blob/b27765edf023668c7d4a85f03bc8845222972802/docs/backlog/P2.md#L21-L22","label":"goat-si/goat: docs/backlog/P2.md"}],"summary":"OBSERVED in a macOS proof: a generated profile with about 2,000 read paths was rejected by sandboxinit with data object length ... exceeds maximum (65535). The launcher failed closed.","fixAnchor":"workaround","src":"cases/macos/permissions/macos-seatbelt-profile-object-limit.md","related":[]}
---

## Symptom

OBSERVED in a macOS proof: a generated profile with about 2,000 read paths was rejected by `sandbox_init` with `data object length ... exceeds maximum (65535)`. The launcher failed closed.

## Repro

Generate the recorded sandbox policy containing roughly 2,000 read paths and apply its compiled Seatbelt profile. Exact paths and standalone commands were not recorded; not rerun here.

## Cause

The profile compiler or loader rejected a data object exceeding 65,535 bytes even though the application's policy input limit was 256 KiB. Which object reached the limit, and whether it is a list or the whole profile, remains unknown.

## Workaround

The source proposes investigating whether rules can be split or paths consolidated, and validating compiled size before launch. These ideas were not verified; do not broaden access merely to shorten a profile.

## Sources

- [goat-si/goat@b27765edf0](https://github.com/goat-si/goat/commit/b27765edf023668c7d4a85f03bc8845222972802)
- [goat-si/goat: docs/backlog/P2.md](https://github.com/goat-si/goat/blob/b27765edf023668c7d4a85f03bc8845222972802/docs/backlog/P2.md#L21-L22)
