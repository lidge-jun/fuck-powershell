---
title: "Electron's Notification.permission says granted even when the person denied notifications in macOS"
description: "The person clicks Don't Allow in macOS's notification prompt, yet the app's settings page shows \"Notifications: Granted\", and notifications never appear. OBSERVED on a fresh macOS 26.6.2 arm64 VM with GOAT 2's desktop…"
fp: {"id":"electron-notification-permission-not-os","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26.6.2 arm64 · goat-si/goat#4160"],"failure":"silent","context":["interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-electron-session-permission","label":"electron session permission"}],"fixes":[{"id":"workaround-native-notification-status","label":"native notification status"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4160","label":"goat-si/goat#4160"},{"url":"https://github.com/goat-si/goat/commit/4c18f97c4254989aeabee06bf74d73b2ec86ebc1","label":"goat-si/goat@4c18f97c42"},{"url":"https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/apps/web/src/settings/PermissionsPage.tsx#L167","label":"goat-si/goat: apps/web/src/settings/PermissionsPage.tsx"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L16","label":"goat-si/goat: docs/design/macos-first-run-update.md"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L77-L85","label":"goat-si/goat: docs/design/macos-first-run-update.md"},{"url":"https://www.electronjs.org/docs/latest/api/session#sessetpermissionrequesthandlerhandler","label":"www.electronjs.org/docs/latest/api/session#sessetpermissionrequesthandlerhandler"}],"summary":"The person clicks Don't Allow in macOS's notification prompt, yet the app's settings page shows \"Notifications: Granted\", and notifications never appear. OBSERVED on a fresh macOS 26.6.2 arm64 VM with GOAT 2's desktop…","fixAnchor":"workaround","src":"cases/macos/permissions/electron-notification-permission-not-os.md","related":[]}
---

## Symptom

The person clicks Don't Allow in macOS's notification prompt, yet the app's settings page shows
"Notifications: Granted", and notifications never appear. OBSERVED on a fresh macOS 26.6.2 arm64
VM with GOAT 2's desktop app.

## Repro

In an Electron app on macOS, deny the system notification prompt (or turn the app off in System
Settings > Notifications), then evaluate in the renderer:

```js
Notification.permission   // "granted"
```

## Cause

In Electron the renderer's `Notification.permission` is answered by the session's permission
handler (granted unless the app's handler says otherwise). It never reads macOS's notification
authorization (UNUserNotificationCenter), and Electron's `systemPreferences` has no read for it
(it covers camera, microphone and screen). The same split exists on Windows and Linux builds
(INFERRED from the same code path; not observed there).

## Workaround

- Do not present `Notification.permission` as the OS answer. Show "set in your computer's
  notification settings" with a button that opens them.
- For a real status, read `UNUserNotificationCenter`'s `authorizationStatus` natively from a
  process with the app's bundle identity and pass it over IPC.

## Sources

- [goat-si/goat#4160](https://github.com/goat-si/goat/pull/4160)
- [goat-si/goat@4c18f97c42](https://github.com/goat-si/goat/commit/4c18f97c4254989aeabee06bf74d73b2ec86ebc1)
- [goat-si/goat: apps/web/src/settings/PermissionsPage.tsx](https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/apps/web/src/settings/PermissionsPage.tsx#L167)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L16)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L77-L85)
- [www.electronjs.org/docs/latest/api/session#sessetpermissionrequesthandlerhandler](https://www.electronjs.org/docs/latest/api/session#sessetpermissionrequesthandlerhandler)
