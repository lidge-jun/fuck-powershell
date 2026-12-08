---
title: "adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument"
description: "An agent types text with adb shell input text ... and the field shows something else: Hello %s arrives as Hello , 50%sale as 50 ale (artemis#160), and text with several spaces loses words after a naive escape replaced…"
fp: {"id":"android-input-text-percent-s-becomes-space","category":"args-quoting","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android 4.4.2 physical · appium/appium#8306","android version-unrecorded · google/artemis#160"],"failure":"silent","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[],"mechanisms":[{"id":"mechanism-input-text-percent-s-substitution","label":"input text percent s substitution"},{"id":"mechanism-adb-shell-remote-reparse","label":"adb shell remote reparse"}],"fixes":[{"id":"workaround-split-input-text-at-percent-s","label":"split input text at percent s"}],"unsafe":[],"refs":[{"url":"https://github.com/google/artemis/issues/160","label":"google/artemis#160"},{"url":"https://github.com/google/artemis/pull/161","label":"google/artemis#161"},{"url":"https://github.com/appium/appium/issues/8306","label":"appium/appium#8306"}],"summary":"An agent types text with adb shell input text ... and the field shows something else: Hello %s arrives as Hello , 50%sale as 50 ale (artemis#160), and text with several spaces loses words after a naive escape replaced…","fixAnchor":"workaround","src":"cases/android/args-quoting/android-input-text-percent-s-becomes-space.md","related":[{"id":"android-adb-shell-args-reparsed-by-device-shell","category":"args-quoting","title":"adb shell joins its arguments with spaces without escaping, and the device's sh parses the line again, so a path with a space or quote splits","os":["android"]}]}
---

## Symptom

An agent types text with `adb shell input text ...` and the field shows something else:
`Hello %s` arrives as `Hello  `, `50%sale` as `50 ale` (artemis#160), and text with
several spaces loses words after a naive escape replaced only the first space (appium#8306).

## Repro

Reported in artemis#160 and appium#8306 (not run here: no Android SDK on this machine):

```
adb shell input text 'Hello%sworld'   # types: Hello world
adb shell input text '50%sale'        # types: 50 ale
```

## Cause

Two layers. The device shell re-parses the `adb shell` line, so a raw space splits the text
into separate arguments (see android-adb-shell-args-reparsed-by-device-shell); the convention
is therefore to send spaces as `%s`. Then `input text` itself (`InputShellCommand`) replaces
every `%s` with a space and offers no escape: `%%s` still yields `% ` (artemis#160).

## Workaround

Encode spaces as `%s`, shell-escape the rest for the device shell, and replace every
occurrence (a global replace, not the first). To type a literal `%s`, split the text at it so
one `input text` call ends with `%` and the next starts with `s` (artemis#161). For arbitrary
or non-ASCII text, prefer the clipboard or an input-method based path over `input text`.

## Sources

- [google/artemis#160](https://github.com/google/artemis/issues/160)
- [google/artemis#161](https://github.com/google/artemis/pull/161)
- [appium/appium#8306](https://github.com/appium/appium/issues/8306)
