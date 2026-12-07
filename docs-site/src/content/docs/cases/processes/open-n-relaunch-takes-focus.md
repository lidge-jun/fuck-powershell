---
title: "relaunching a macOS app with open -n brings it to the front, stealing focus from the app the person is using"
description: "A background app restarts itself (an automatic update, a crash recovery) while the person works in another app. Focus jumps to Finder when the old instance quits and then to the relaunched app, so keystrokes land in the…"
fp: {"id":"open-n-relaunch-takes-focus","category":"processes","os":["macos"],"versions":null,"applies":{"session":["gui"]},"appliesSummary":"macos · session gui","verifiedOn":["macos 26.6.2 arm64 · goat-si/goat#4157"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"}],"invokes":[{"id":"command-open","label":"open"}],"failsAs":[],"mechanisms":[{"id":"mechanism-launchservices-open-activates","label":"launchservices open activates"}],"fixes":[{"id":"workaround-open-in-background","label":"open in background"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4157","label":"goat-si/goat#4157"},{"url":"https://github.com/goat-si/goat/commit/c6050454addf601bdaa7831ca396bba78080b8ed","label":"goat-si/goat@c6050454ad"},{"url":"https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/updates/applyVerifiedUpdate.ts#L96-L97","label":"goat-si/goat: apps/desktop/src/updates/applyVerifiedUpdate.ts"},{"url":"https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/main.ts#L922","label":"goat-si/goat: apps/desktop/src/main.ts"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L14","label":"goat-si/goat: docs/design/macos-first-run-update.md"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L102-L108","label":"goat-si/goat: docs/design/macos-first-run-update.md"}],"summary":"A background app restarts itself (an automatic update, a crash recovery) while the person works in another app. Focus jumps to Finder when the old instance quits and then to the relaunched app, so keystrokes land in the…","fixAnchor":"workaround","src":"cases/macos/processes/open-n-relaunch-takes-focus.md","related":[]}
---

## Symptom

A background app restarts itself (an automatic update, a crash recovery) while the person works
in another app. Focus jumps to Finder when the old instance quits and then to the relaunched app,
so keystrokes land in the wrong window. OBSERVED on a fresh macOS 26.6.2 arm64 VM: focus went to
Finder at 21:51:34 and back at 21:51:37 during GOAT 2's update restart.

## Repro

```sh
# while another app is frontmost
osascript -e 'quit app "MyApp"'; open -n /Applications/MyApp.app      # MyApp comes to the front
osascript -e 'quit app "MyApp"'; open -n -g /Applications/MyApp.app   # stays in the background
```

An Electron app that opens its first window with `win.show()` + `win.focus()` activates itself
even when it was launched with `-g`.

## Cause

Two activations stack up. `open` asks LaunchServices to launch the app and activate it unless
`-g` is given, and the app's own first window activates it again when it calls `show()` and
`focus()`. Quitting the frontmost app also hands focus to Finder in between.

## Workaround

- Relaunch with `open -n -g <app>` and pass a flag (GOAT 2 uses `--args --goat2-background-relaunch`)
  that tells the new instance to show its first window with `showInactive()`.
- Restart automatically only while the person is away (system idle time), never in the middle of
  their work.
- The source did not verify the combined fix end to end on a signed build (its NOT RUN list);
  check both activations when you apply it.

## Sources

- [goat-si/goat#4157](https://github.com/goat-si/goat/pull/4157)
- [goat-si/goat@c6050454ad](https://github.com/goat-si/goat/commit/c6050454addf601bdaa7831ca396bba78080b8ed)
- [goat-si/goat: apps/desktop/src/updates/applyVerifiedUpdate.ts](https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/updates/applyVerifiedUpdate.ts#L96-L97)
- [goat-si/goat: apps/desktop/src/main.ts](https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/main.ts#L922)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L14)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L102-L108)
