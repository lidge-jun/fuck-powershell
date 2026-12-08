---
title: "two different adb binaries on one machine keep killing each other's server: \\\"adb server version (40) doesn't match this client (41); killing...\\\""
description: "A tool prints"
fp: {"id":"android-adb-server-client-version-mismatch","category":"versions","os":["android"],"versions":null,"applies":{},"appliesSummary":"android","verifiedOn":["android version-unrecorded · Genymobile/scrcpy#5660"],"failure":"misleading-error","context":["agent","ci","interactive"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-adb-server-version-mismatch","label":"adb server version mismatch"}],"mechanisms":[{"id":"mechanism-adb-server-client-version-lock","label":"adb server client version lock"}],"fixes":[{"id":"workaround-single-adb-binary","label":"single adb binary"}],"unsafe":[],"refs":[{"url":"https://github.com/Genymobile/scrcpy/issues/5660","label":"Genymobile/scrcpy#5660"},{"url":"https://github.com/Genymobile/scrcpy/issues/3135","label":"Genymobile/scrcpy#3135"},{"url":"https://github.com/Genymobile/scrcpy/blob/0abee2d01e0b89e7fd7aec26b4b9b0f512463f2f/FAQ.md#conflicts-between-adb-versions","label":"Genymobile/scrcpy: FAQ.md"}],"summary":"A tool prints","fixAnchor":"workaround","src":"cases/android/versions/android-adb-server-client-version-mismatch.md","related":[]}
---

## Symptom

A tool prints

```
adb server version (40) doesn't match this client (41); killing...
```

and its device connection, or another tool's, drops. It recurs whenever the two tools take
turns: an IDE or emulator with one platform-tools, a package-manager adb on PATH, and a tool
that bundles its own adb (scrcpy reports #5660, #3135).

## Repro

Reported in scrcpy#5660 and #3135 (not run here: no Android SDK on this machine). Start the
server with one adb (`adb start-server`), then run any command with an adb of a different
version.

## Verification note

The issues show the message; the mechanism and fix come from scrcpy's FAQ section "Conflicts
between adb versions", which the maintainer linked as the answer in #5660. No adb was run for
this case.

## Cause

The adb client talks to one background server per host (port 5037) and requires the same
version. A client that finds a server of another version kills it and starts its own, which
drops every connection the other tools had through the old server.

## Workaround

Use one adb on the machine: find them with `which -a adb` (`where adb` on Windows) and
`adb version`, remove or stop using the extra copies, and point bundling tools at the same
binary (scrcpy reads `ADB=/path/to/adb`; the Android Gradle plugin and Studio use the SDK's
`platform-tools`). Then `adb kill-server` once.

## Sources

- [Genymobile/scrcpy#5660](https://github.com/Genymobile/scrcpy/issues/5660)
- [Genymobile/scrcpy#3135](https://github.com/Genymobile/scrcpy/issues/3135)
- [Genymobile/scrcpy: FAQ.md](https://github.com/Genymobile/scrcpy/blob/0abee2d01e0b89e7fd7aec26b4b9b0f512463f2f/FAQ.md#conflicts-between-adb-versions)
