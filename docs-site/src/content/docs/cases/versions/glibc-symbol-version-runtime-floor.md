---
title: "A newer glibc symbol can break an older Linux runtime"
description: "OBSERVED: a release ABI audit rejected Linux driver prebuilts requiring GLIBC2.29 and GLIBC2.30 against a 2.28 floor. A separate build targeting that floor failed on gettid; the target was an ABI constraint, not an…"
fp: {"id":"glibc-symbol-version-runtime-floor","category":"versions","os":["linux"],"versions":null,"applies":{"libc":[{"name":"glibc","range":null}]},"appliesSummary":"linux · libc glibc","verifiedOn":["linux version-unrecorded · goat-si/goat@046ad58ac7"],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-abi-floor-failure","label":"abi floor failure"}],"mechanisms":[{"id":"mechanism-glibc-symbol-version-floor","label":"glibc symbol version floor"}],"fixes":[{"id":"workaround-build-audit-abi-floor","label":"build audit abi floor"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/046ad58ac7757d7d56789c2acc5a201b14a9753a","label":"goat-si/goat@046ad58ac7"},{"url":"https://github.com/goat-si/goat/blob/046ad58ac7757d7d56789c2acc5a201b14a9753a/scripts/release/server-archive-layout.ts#L9-L19","label":"goat-si/goat: scripts/release/server-archive-layout.ts"},{"url":"https://github.com/goat-si/goat/commit/86d29a65a75cac3ca329aaf416dae10ef823c9f8","label":"goat-si/goat@86d29a65a7"},{"url":"https://github.com/goat-si/goat/blob/86d29a65a75cac3ca329aaf416dae10ef823c9f8/crates/goat2-host-search/src/search/backfill.rs#L631-L641","label":"goat-si/goat: crates/goat2-host-search/src/search/backfill.rs"}],"summary":"OBSERVED: a release ABI audit rejected Linux driver prebuilts requiring GLIBC2.29 and GLIBC2.30 against a 2.28 floor. A separate build targeting that floor failed on gettid; the target was an ABI constraint, not an…","fixAnchor":"workaround","src":"cases/linux/versions/glibc-symbol-version-runtime-floor.md","related":[]}
---

## Symptom

OBSERVED: a release ABI audit rejected Linux driver prebuilts requiring GLIBC_2.29 and GLIBC_2.30 against a 2.28 floor. A separate build targeting that floor failed on `gettid`; the target was an ABI constraint, not an observed runtime host.

## Repro

Not run here. Inspect a Linux ELF binary's version requirements:

```sh
readelf --version-info ./program
```

Compare every executable and shared library's GLIBC requirements with the oldest supported runtime.

## Cause

INFERRED: versioned glibc imports require the target loader to supply the required symbol versions. A binary built with newer imports can fail on an older runtime. The cited failure was an audit and a link failure, not an actual launch on glibc 2.28.

## Workaround

Build against the oldest supported ABI and audit all bundled ELF files. The project temporarily omitted incompatible driver prebuilts; this removes that bundled feature until a compatible driver is supplied. Its `gettid` call was replaced by a Linux syscall, a specific fix that must account for syscall errors and portability.

## Sources

- [goat-si/goat@046ad58ac7](https://github.com/goat-si/goat/commit/046ad58ac7757d7d56789c2acc5a201b14a9753a)
- [goat-si/goat: scripts/release/server-archive-layout.ts](https://github.com/goat-si/goat/blob/046ad58ac7757d7d56789c2acc5a201b14a9753a/scripts/release/server-archive-layout.ts#L9-L19)
- [goat-si/goat@86d29a65a7](https://github.com/goat-si/goat/commit/86d29a65a75cac3ca329aaf416dae10ef823c9f8)
- [goat-si/goat: crates/goat2-host-search/src/search/backfill.rs](https://github.com/goat-si/goat/blob/86d29a65a75cac3ca329aaf416dae10ef823c9f8/crates/goat2-host-search/src/search/backfill.rs#L631-L641)
