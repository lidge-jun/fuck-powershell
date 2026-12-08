---
title: "simctl writes its usage text to stdout on a bad subcommand, and its exit codes are not a stable vocabulary"
description: "A wrapper runs xcrun simctl <something> ... -j (or any subcommand whose stdout it parses) and gets a JSON parse error or a \"device list\" made of help lines. The real problem was a misspelled or unsupported subcommand,…"
fp: {"id":"ios-simctl-errors-print-usage-on-stdout","category":"exit-codes","os":["ios"],"versions":null,"applies":{"env":["simulator"]},"appliesSummary":"ios · env simulator","verifiedOn":["ios 26.0 simulator · first-party probe 2026-12-08"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-simctl","label":"simctl"}],"failsAs":[{"id":"error-invalid-json","label":"invalid json"}],"mechanisms":[{"id":"mechanism-simctl-usage-to-stdout","label":"simctl usage to stdout"}],"fixes":[{"id":"workaround-check-exit-status-before-parsing","label":"check exit status before parsing"}],"unsafe":[],"refs":[{"url":"https://github.com/SmartTechBrewery/rover/issues/214","label":"SmartTechBrewery/rover#214"}],"summary":"A wrapper runs xcrun simctl <something> ... -j (or any subcommand whose stdout it parses) and gets a JSON parse error or a \"device list\" made of help lines. The real problem was a misspelled or unsupported subcommand,…","fixAnchor":"workaround","src":"cases/ios/exit-codes/ios-simctl-errors-print-usage-on-stdout.md","related":[{"id":"windows-utf8-bom-json-parse","category":"encoding","title":"A UTF-8 BOM survives Node decoding and JSON.parse rejects it","os":["windows","macos"]},{"id":"backslash-quote-ends-span","category":"args-quoting","title":"escaping a quote ENDS the quoted span, so one JSON argument silently becomes several","os":["windows"]}]}
---

## Symptom

A wrapper runs `xcrun simctl <something> ... -j` (or any subcommand whose stdout it parses)
and gets a JSON parse error or a "device list" made of help lines. The real problem was a
misspelled or unsupported subcommand, which simctl reported on stdout.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08):

```
xcrun simctl nosuchcmd >out.txt 2>err.txt; echo $?   # 1
wc -c out.txt err.txt                                # 2969 bytes of usage on stdout, 35 on stderr
xcrun simctl getenv booted HOME; echo $?             # "No devices are booted."  148
xcrun simctl launch 00000000-0000-0000-0000-000000000000 com.apple.Preferences; echo $?
                                                     # "Invalid device: ..."     148
```

rover#214 measured the same spread on macOS 26.6.2 / Xcode 26.4.1: 148 for an invalid
device, 1 with usage on stdout for an unrecognised subcommand, 3 for a terminate that found
nothing.

## Cause

simctl prints its full usage to stdout when it cannot resolve the subcommand, and returns
numeric codes that differ per subcommand and failure; they are not documented as an
interface. A caller that decides success by "stdout parsed" or by one specific code misreads
the failure.

## Workaround

Check the exit status before reading stdout, treat any non-zero status as a failure, and
keep both streams for the error message. Do not branch on particular simctl exit numbers.
Prefer `-j`/`--json` output where a subcommand offers it, and parse it only after a zero exit.

## Sources

- [SmartTechBrewery/rover#214](https://github.com/SmartTechBrewery/rover/issues/214)
