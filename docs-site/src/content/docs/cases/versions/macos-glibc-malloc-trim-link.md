---
title: "A glibc malloc_trim call fails to link on macOS"
description: "INFERRED: a direct malloctrim reference can fail to link on macOS. The commit describes a macOS link fix for an RSS example, but records no failing run or linker transcript."
fp: {"id":"macos-glibc-malloc-trim-link","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · commit describes a link fix without a recorded failure"],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-missing-link-symbol","label":"missing link symbol"}],"mechanisms":[{"id":"mechanism-glibc-only-allocator-api","label":"glibc only allocator api"}],"fixes":[{"id":"workaround-guard-glibc-allocator-api","label":"guard glibc allocator api"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/3da7bba7b8c3d761c9d90fd5d6f3d21c72e2e1e7","label":"goat-si/goat@3da7bba7b8"},{"url":"https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432","label":"goat-si/goat@53accadd75"},{"url":"https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17","label":"goat-si/goat: crates/goat2-host-kit/src/heap.rs"}],"summary":"INFERRED: a direct malloctrim reference can fail to link on macOS. The commit describes a macOS link fix for an RSS example, but records no failing run or linker transcript.","fixAnchor":"workaround","src":"cases/macos/versions/macos-glibc-malloc-trim-link.md","related":[]}
---

## Symptom

INFERRED: a direct `malloc_trim` reference can fail to link on macOS. The commit describes a macOS link fix for an RSS example, but records no failing run or linker transcript.

## Repro

Not run here. An unconditional foreign function declaration and call to `malloc_trim(0)` in a native macOS executable can reach the link step without a corresponding symbol.

## Cause

INFERRED: `malloc_trim` is a glibc allocator API; macOS does not provide glibc as its system allocator. A Linux-only OS guard is also insufficient for non-glibc Linux targets.

## Workaround

Guard the call for Linux with the GNU libc environment and use a platform-specific implementation or no operation elsewhere. The cited wrapper does the latter.

## Sources

- [goat-si/goat@3da7bba7b8](https://github.com/goat-si/goat/commit/3da7bba7b8c3d761c9d90fd5d6f3d21c72e2e1e7)
- [goat-si/goat@53accadd75](https://github.com/goat-si/goat/commit/53accadd754fe79cf4805ae3a0862aa642113432)
- [goat-si/goat: crates/goat2-host-kit/src/heap.rs](https://github.com/goat-si/goat/blob/53accadd754fe79cf4805ae3a0862aa642113432/crates/goat2-host-kit/src/heap.rs#L9-L17)
