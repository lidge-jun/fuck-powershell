---
title: "from iOS 17 there is no per-version Developer Disk Image to mount, so tools built on the old image mounter lose screenshots and debugging"
description: "On an iOS 17 device, a tool that worked on iOS 16 fails before it does anything useful:"
fp: {"id":"ios17-legacy-developer-disk-image-gone","category":"versions","os":["ios"],"versions":null,"applies":{"ios":">=17","env":["physical"]},"appliesSummary":"ios >=17 · env physical","verifiedOn":["ios 17 physical · libimobiledevice/libimobiledevice#1452","ios 17 physical · libimobiledevice/libimobiledevice#1465"],"failure":"misleading-error","context":["agent","ci","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-ios","label":"ios"}],"invokes":[],"failsAs":[{"id":"error-developer-service-unavailable","label":"developer service unavailable"}],"mechanisms":[{"id":"mechanism-ios17-personalized-ddi","label":"ios17 personalized ddi"}],"fixes":[{"id":"workaround-personalized-ddi-mount","label":"personalized ddi mount"}],"unsafe":[],"refs":[{"url":"https://github.com/libimobiledevice/libimobiledevice/issues/1452","label":"libimobiledevice/libimobiledevice#1452"},{"url":"https://github.com/libimobiledevice/libimobiledevice/issues/1465","label":"libimobiledevice/libimobiledevice#1465"},{"url":"https://github.com/libimobiledevice/libimobiledevice/issues/1547","label":"libimobiledevice/libimobiledevice#1547"},{"url":"https://github.com/doronz88/pymobiledevice3/pull/1986","label":"doronz88/pymobiledevice3#1986"}],"summary":"On an iOS 17 device, a tool that worked on iOS 16 fails before it does anything useful:","fixAnchor":"workaround","src":"cases/ios/versions/ios17-legacy-developer-disk-image-gone.md","related":[]}
---

## Symptom

On an iOS 17 device, a tool that worked on iOS 16 fails before it does anything useful:

```
Failed to capture device screen shot: Could not start screenshotr service: Invalid service
Remember that you have to mount the Developer disk image on your device ...
```

and the mount it asks for cannot be done, because Xcode no longer ships a disk image and
signature for that iOS version (libimobiledevice#1465, #1452).

## Repro

Historical, from the cited reports (no physical device was available for this case):

1. Plug an iOS 17 device into a Mac with Xcode 15 or later.
2. Look for `Platforms/iPhoneOS.platform/DeviceSupport/17.x/DeveloperDiskImage.dmg`: the
   per-version folders stop at 16.4 (#1452, #1547).
3. Run `idevicescreenshot` or `ideviceimagemounter`: the screenshot service is missing and the
   legacy mount has nothing to mount.

## Cause

From iOS 17 the developer services come from one personalized image (`iOS_DDI.dmg` under
Xcode's `CoreDeviceDDIs`), signed for the specific device through Apple's TSS server, instead
of a per-version image plus a static `.dmg.signature` (#1452, #1547). How a tool gets that image
onto the device is its own choice: pymobiledevice3#1986 makes its `auto-mount` install a Cryptex
through `cryptexd` over an RSD tunnel from iOS 17.4, and still mounts the personalized image
elsewhere, so the plain lockdown image-mounter path of iOS 16 tools is not the whole story.

## Workaround

Use a toolchain that performs personalized mounting over CoreDevice: Xcode/`devicectl`, or
pymobiledevice3's `mounter auto-mount`, which picks the legacy image, the personalized image
or the Cryptex install by iOS version. Check the device's iOS version before choosing the
code path, and report a missing developer service as "developer image not mounted" instead
of a generic service error.

## Sources

- [libimobiledevice/libimobiledevice#1452](https://github.com/libimobiledevice/libimobiledevice/issues/1452)
- [libimobiledevice/libimobiledevice#1465](https://github.com/libimobiledevice/libimobiledevice/issues/1465)
- [libimobiledevice/libimobiledevice#1547](https://github.com/libimobiledevice/libimobiledevice/issues/1547)
- [doronz88/pymobiledevice3#1986](https://github.com/doronz88/pymobiledevice3/pull/1986)
