---
title: "Electron's Notification.permission says granted even when the person denied notifications in macOS"
description: "permissions landmine — silent (macos)"
sidebar:
  label: "electron notification permission not os"
---

<p class="case-eyebrow">permissions · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">interactive</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#electron-session-permission">electron-session-permission</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 arm64 · goat-si/goat#4160</span></div><div class="row"><span class="k">Affects</span><span class="v">macos, electron</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">electron session permission</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">native notification status</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/pull/4160>
- <https://github.com/goat-si/goat/commit/4c18f97c4254989aeabee06bf74d73b2ec86ebc1>
- <https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/apps/web/src/settings/PermissionsPage.tsx#L167>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L16>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L77-L85>
- <https://www.electronjs.org/docs/latest/api/session#sessetpermissionrequesthandlerhandler>
