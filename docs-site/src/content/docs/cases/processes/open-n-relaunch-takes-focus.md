---
title: "relaunching a macOS app with open -n brings it to the front, stealing focus from the app the person is using"
description: "processes landmine — silent (macos · session gui)"
sidebar:
  label: "open n relaunch takes focus"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">interactive</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#launchservices-open-activates">launchservices-open-activates</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos · session gui</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 arm64 · goat-si/goat#4157</span></div><div class="row"><span class="k">Affects</span><span class="v">macos, electron</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">launchservices open activates</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">open in background</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/pull/4157>
- <https://github.com/goat-si/goat/commit/c6050454addf601bdaa7831ca396bba78080b8ed>
- <https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/updates/applyVerifiedUpdate.ts#L96-L97>
- <https://github.com/goat-si/goat/blob/c6050454addf601bdaa7831ca396bba78080b8ed/apps/desktop/src/main.ts#L922>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L14>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L102-L108>
