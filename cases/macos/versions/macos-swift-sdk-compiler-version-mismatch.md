---
id: macos-swift-sdk-compiler-version-mismatch
title: "A newer macOS SDK can fail to build with an older Swift compiler"
category: versions
os: [macos]
applies:
  arch: [arm64]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 26.6.2 arm64 · goat-si/goat#3479"
refs:
  - https://github.com/goat-si/goat/issues/3479
ontology:
  affects: [env-macos]
  manifests_as: [error-swift-sdk-unsupported]
  caused_by: [mechanism-swift-sdk-compiler-mismatch]
  mitigated_by: [workaround-match-swift-sdk-toolchain]
---

# A newer macOS SDK can fail to build with an older Swift compiler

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
