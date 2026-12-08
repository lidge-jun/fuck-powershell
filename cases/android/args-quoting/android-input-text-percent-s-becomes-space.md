---
id: android-input-text-percent-s-becomes-space
title: "adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument"
category: args-quoting
os: [android]
failure: silent
context: [agent, script]
source: third-party
repro: historical
verified_on:
  - "android 4.4.2 physical · appium/appium#8306"
  - "android version-unrecorded · google/artemis#160"
refs:
  - https://github.com/google/artemis/issues/160
  - https://github.com/google/artemis/pull/161
  - https://github.com/appium/appium/issues/8306
ontology:
  affects: [env-android]
  invokes: [command-adb]
  caused_by: [mechanism-input-text-percent-s-substitution, mechanism-adb-shell-remote-reparse]
  mitigated_by: [workaround-split-input-text-at-percent-s]
---

# adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument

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
