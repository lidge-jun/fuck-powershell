---
title: "devicectl documents its standard output as human-only; scripts must read the versioned --json-output file"
description: "A script scrapes the table printed by xcrun devicectl list devices (names, states, identifiers) and works until an Xcode update changes a column, a header or the wording; then it silently finds no device or the wrong…"
fp: {"id":"ios-devicectl-human-output-unstable","category":"parsing","os":["ios"],"versions":null,"applies":{},"appliesSummary":"ios","verifiedOn":["ios version-unrecorded · first-party probe 2026-12-08"],"failure":"silent","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-devicectl","label":"devicectl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-devicectl-human-output-unversioned","label":"devicectl human output unversioned"}],"fixes":[{"id":"workaround-devicectl-json-output","label":"devicectl json output"}],"unsafe":[],"refs":[{"url":"https://github.com/flutter/flutter/blob/2a61cbe55f355d8ac4d9059dc7b4b9ccceeae173/packages/flutter_tools/lib/src/ios/core_devices.dart#L419","label":"flutter/flutter: packages/flutter_tools/lib/src/ios/core_devices.dart"}],"summary":"A script scrapes the table printed by xcrun devicectl list devices (names, states, identifiers) and works until an Xcode update changes a column, a header or the wording; then it silently finds no device or the wrong…","fixAnchor":"workaround","src":"cases/ios/parsing/ios-devicectl-human-output-unstable.md","related":[]}
---

## Symptom

A script scrapes the table printed by `xcrun devicectl list devices` (names, states,
identifiers) and works until an Xcode update changes a column, a header or the wording;
then it silently finds no device or the wrong field.

## Repro

OBSERVED on macOS 27.0 with Xcode 27.0 (2026-12-08). The tool states the contract itself:

```
$ xcrun devicectl help
... tools is supported via JSON output captured to a file, which is versioned and
will remain stable across releases. Standard output is meant for human
consumption and is not guaranteed to be stable across releases.
```

The same help documents `-j, --json-output <path>`, `-` for stdout (human output then
moves to stderr), and that a few commands that write binary or remote stdout reject the
stdout forms. This case records the documented contract; a column change between two
Xcode releases was not captured here.

## Cause

Only the JSON document is a versioned interface. The human table is free to change in any
Xcode release.

## Workaround

Always pass `--json-output <file>` (or `-` where the command allows it) and read fields from
the JSON; keep stdout for logs. Pass `--omit-deprecated-fields-in-json` in tests to find
fields you still depend on that are scheduled to go. Flutter's tool drives devicectl this
way (core_devices.dart).

## Sources

- [flutter/flutter: packages/flutter_tools/lib/src/ios/core_devices.dart](https://github.com/flutter/flutter/blob/2a61cbe55f355d8ac4d9059dc7b4b9ccceeae173/packages/flutter_tools/lib/src/ios/core_devices.dart#L419)
