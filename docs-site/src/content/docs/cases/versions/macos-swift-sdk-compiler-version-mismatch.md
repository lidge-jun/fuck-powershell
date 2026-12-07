---
title: "A newer macOS SDK can fail to build with an older Swift compiler"
description: "OBSERVED on macOS 26.6.2 arm64: native helper builds failed with failed to build module 'Swift'; this SDK is not supported by the compiler. The selected macOS 27.0 SDK was built with Swift 6.4, while the installed…"
fp: {"id":"macos-swift-sdk-compiler-version-mismatch","category":"versions","os":["macos"],"versions":null,"applies":{"arch":["arm64"]},"appliesSummary":"macos · arch arm64","verifiedOn":["macos 26.6.2 arm64 · goat-si/goat#3479"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-swift-sdk-unsupported","label":"swift sdk unsupported"}],"mechanisms":[{"id":"mechanism-swift-sdk-compiler-mismatch","label":"swift sdk compiler mismatch"}],"fixes":[{"id":"workaround-match-swift-sdk-toolchain","label":"match swift sdk toolchain"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/3479","label":"goat-si/goat#3479"}],"summary":"OBSERVED on macOS 26.6.2 arm64: native helper builds failed with failed to build module 'Swift'; this SDK is not supported by the compiler. The selected macOS 27.0 SDK was built with Swift 6.4, while the installed…","fixAnchor":"workaround","src":"cases/macos/versions/macos-swift-sdk-compiler-version-mismatch.md","related":[]}
---

## Symptom

OBSERVED on macOS 26.6.2 arm64: native helper builds failed with `failed to build module 'Swift'; this SDK is not supported by the compiler`. The selected macOS 27.0 SDK was built with Swift 6.4, while the installed compiler was Swift 6.3.3. Multiple test files failed during their native build.

## Repro

The source issue records the failing builds; this diagnostic was not rerun here:

```sh
swiftc --version
xcode-select -p
xcrun --show-sdk-path
```

Compare the selected SDK with the compiler reported in the build error; the issue records Command Line Tools as the selected developer directory.

## Cause

INFERRED from the recorded compiler diagnostics: the SDK's Swift module interface used language features the installed compiler could not process. SDK selection and compiler installation therefore need compatible versions; merely having an SDK present is not sufficient.

## Workaround

The issue suggests installing a matching Xcode or Command Line Tools toolchain, or selecting the existing 26.5 SDK through `SDKROOT` for test runs. These are proposed remedies, not a recorded successful fix; check the selected compiler and rebuild after changing the environment.

## Sources

- [goat-si/goat#3479](https://github.com/goat-si/goat/issues/3479)
