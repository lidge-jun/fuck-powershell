---
title: "a development-signed app will not run on an iPhone until Developer Mode is on, and turning it on needs a restart and the passcode on the device"
description: "An unattended job builds, signs and installs a development build on a physical device, and the run step fails or the device refuses to launch it, with Xcode's device UI asking for Developer Mode. Nothing on the host can…"
fp: {"id":"ios-developer-mode-required-for-dev-builds","category":"permissions","os":["ios"],"versions":null,"applies":{"env":["physical"]},"appliesSummary":"ios · env physical","verifiedOn":["ios not-observed · documented in Apple's Enabling Developer Mode on a device article"],"failure":"hard-error","context":["agent","ci"],"source":"third-party","repro":"historical","affects":[{"id":"env-ios","label":"ios"}],"invokes":[],"failsAs":[{"id":"error-developer-mode-disabled","label":"developer mode disabled"}],"mechanisms":[{"id":"mechanism-ios-developer-mode-gate","label":"ios developer mode gate"}],"fixes":[{"id":"workaround-enable-developer-mode-once","label":"enable developer mode once"}],"unsafe":[],"refs":[{"url":"https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device","label":"developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device"}],"summary":"An unattended job builds, signs and installs a development build on a physical device, and the run step fails or the device refuses to launch it, with Xcode's device UI asking for Developer Mode. Nothing on the host can…","fixAnchor":"workaround","src":"cases/ios/permissions/ios-developer-mode-required-for-dev-builds.md","related":[]}
---

## Symptom

An unattended job builds, signs and installs a development build on a physical device, and
the run step fails or the device refuses to launch it, with Xcode's device UI asking for
Developer Mode. Nothing on the host can clear it.

## Repro

Documented, not observed here (no physical device). Per Apple's article: Developer Mode
gates "building and running an app from Xcode, or installing an .ipa" of development-signed
software on iOS, iPadOS, watchOS and visionOS; tvOS has none.

## Cause

The switch appears in Settings > Privacy & Security only after the device has been paired
with a Mac. Turning it on shows a warning, restarts the device, and after the restart asks
for confirmation and the device passcode. Those steps happen on the device.

## Workaround

Treat Developer Mode as one-time device provisioning done by a person: pair, enable, restart,
confirm. In automation, check for it before the build step and fail with a clear "enable
Developer Mode on <device name>" message instead of retrying installs. Check again on every
run: the article notes that Developer Mode can be turned off on a previously paired device.

## Sources

- [developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device)
