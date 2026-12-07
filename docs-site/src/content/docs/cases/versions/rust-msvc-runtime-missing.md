---
title: "a Rust MSVC binary can need a runtime missing on the target Windows machine"
description: "OBSERVED as reported in the show-me-the-env commit: the native Rust floor \"printed nothing on agenv-win11-eval\". The commit says the default-built binaries imported VCRUNTIME140.dll and attributes the failure to that…"
fp: {"id":"rust-msvc-runtime-missing","category":"versions","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-native-runtime-unavailable","label":"native runtime unavailable"}],"mechanisms":[{"id":"mechanism-msvc-dynamic-runtime-dependency","label":"msvc dynamic runtime dependency"}],"fixes":[{"id":"workaround-msvc-runtime-provision-or-static","label":"msvc runtime provision or static"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/3929195cb3a89a03926e03e291382285b0069715","label":"LilMGenius/show-me-the-env@3929195cb3"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/3929195cb3a89a03926e03e291382285b0069715/bench/native-floor/.cargo/config.toml#L1-L2","label":"LilMGenius/show-me-the-env: bench/native-floor/.cargo/config.toml"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/3929195cb3a89a03926e03e291382285b0069715/bench/shell-tauri/.cargo/config.toml#L1-L2","label":"LilMGenius/show-me-the-env: bench/shell-tauri/.cargo/config.toml"}],"summary":"OBSERVED as reported in the show-me-the-env commit: the native Rust floor \"printed nothing on agenv-win11-eval\". The commit says the default-built binaries imported VCRUNTIME140.dll and attributes the failure to that…","fixAnchor":"workaround","src":"cases/windows/versions/rust-msvc-runtime-missing.md","related":[]}
---

## Symptom

OBSERVED as reported in the show-me-the-env commit: the native Rust floor "printed nothing on agenv-win11-eval". The commit says the default-built binaries imported `VCRUNTIME140.dll` and attributes the failure to that runtime being absent. It records no specific Windows loader error, so a missing DLL was the project's diagnosis rather than a loader message quoted here.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

Historical reconstruction, not independently run. On a Windows build machine with Rust's `x86_64-pc-windows-msvc` target and Visual Studio C++ build tools, build a small program with the default target settings:

```powershell
cargo new runtime-probe --bin
Set-Location runtime-probe
cargo build --release --target x86_64-pc-windows-msvc
```

Inspect `target\x86_64-pc-windows-msvc\release\runtime-probe.exe` with the Visual Studio Developer Command Prompt's `dumpbin /dependents` and check its actual DLL imports. Copy the exe to a disposable matching-architecture Windows guest known to lack the required VC runtime and run it. Compare with the same guest after installing the matching Microsoft Visual C++ Redistributable. Do not remove shared runtime files from a working system. Depending on the toolchain and target environment, the build may not have the stated dependency or the guest may already have it.

## Cause

INFERRED from the commit's diagnosis: a binary dynamically linked to a Microsoft C runtime needs the matching runtime available at load time on the destination; building successfully on a development machine does not prove that dependency exists on a fresh target. The failure is a missing native dependency, distinct from a WindowsApps interpreter alias that launches a Store prompt.

## Workaround

Provision the appropriate supported Visual C++ Redistributable for the target architecture, or build with static CRT linkage where the target and dependencies support it. The project sets `rustflags = ["-C", "target-feature=+crt-static"]` for `x86_64-pc-windows-msvc`. Inspect the resulting dependencies and test on a clean target; static CRT linkage does not guarantee that every other native DLL dependency is bundled.

## Verification note

The commit reports the silent execution and its runtime diagnosis; it does not quote a loader error or show the diagnostic procedure. The reproduction and redistributable control have not been independently run for this draft.

## Sources

- [LilMGenius/show-me-the-env@3929195cb3](https://github.com/LilMGenius/show-me-the-env/commit/3929195cb3a89a03926e03e291382285b0069715)
- [LilMGenius/show-me-the-env: bench/native-floor/.cargo/config.toml](https://github.com/LilMGenius/show-me-the-env/blob/3929195cb3a89a03926e03e291382285b0069715/bench/native-floor/.cargo/config.toml#L1-L2)
- [LilMGenius/show-me-the-env: bench/shell-tauri/.cargo/config.toml](https://github.com/LilMGenius/show-me-the-env/blob/3929195cb3a89a03926e03e291382285b0069715/bench/shell-tauri/.cargo/config.toml#L1-L2)
