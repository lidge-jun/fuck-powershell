---
title: "Embedded quotes and empty args vanish before native commands see them"
description: "A native command receives mangled arguments: embedded double quotes are stripped, empty-string arguments disappear entirely, JSON payloads arrive corrupted. The PowerShell side looks correct; only the receiving program…"
fp: {"id":"oss-native-arg-quoting","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"third-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-native-argv-rebuild","label":"native argv rebuild"}],"fixes":[{"id":"workaround-ps-native-argument-passing","label":"ps native argument passing"},{"id":"workaround-file-payload","label":"file payload"}],"unsafe":[],"refs":[{"url":"https://github.com/PowerShell/PowerShell/pull/14692","label":"PowerShell/PowerShell#14692"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/77153112420acaadd961defc6a2b9a170ee70d43","label":"lidge-jun/cli-jaw@7715311242"},{"url":"https://github.com/PowerShell/PowerShell/pull/15408","label":"PowerShell/PowerShell#15408"},{"url":"https://github.com/lidge-jun/opencodex/commit/9534c0c94bbdb337a738704989cf7e8f813db47c","label":"lidge-jun/opencodex@9534c0c94b"}],"summary":"A native command receives mangled arguments: embedded double quotes are stripped, empty-string arguments disappear entirely, JSON payloads arrive corrupted. The PowerShell side looks correct; only the receiving program…","fixAnchor":"workaround","src":"cases/windows/args-quoting/oss-native-arg-quoting.md","related":[{"id":"backslash-quote-ends-span","category":"args-quoting","title":"escaping a quote ENDS the quoted span, so one JSON argument silently becomes several","os":["windows"]},{"id":"prose-as-unknown-flags","category":"args-quoting","title":"when a CLI reports your prose as unknown flags, PowerShell shredded the argument - not the CLI","os":["windows"]}]}
---

## Symptom

A native command receives mangled arguments: embedded double quotes are stripped,
empty-string arguments disappear entirely, JSON payloads arrive corrupted. The
PowerShell side looks correct; only the receiving program sees the damage.

## Repro

```powershell
node -e "console.log(JSON.stringify(process.argv.slice(1)))" '{"key": "value"}' ""
# Legacy argument passing: quotes stripped, empty arg dropped:
# ["{key: value}"]
```

## Cause

PowerShell historically rebuilt a command line string for native processes instead
of passing an argument vector, re-quoting by heuristic. PR #14692 introduced
`$PSNativeCommandArgumentPassing = 'Standard'` (7.2+) using .NET ArgumentList to
fix quotes/empty/space handling — and PR #15408 immediately had to carve out a
Windows legacy mode because some Windows CLIs (msiexec-style `KEY="value"`)
depended on the broken behavior. The trap is version- and platform-dependent.

## Workaround

- Pin behavior explicitly on 7.2+: `$PSNativeCommandArgumentPassing = 'Standard'`
  (or `'Legacy'` when a Windows CLI needs it).
- Pass complex payloads via files or stdin, never inline JSON arguments, when 5.1
  must be supported.
- Test argument round-trips on every runtime you claim to support.

## Sources

- [PowerShell/PowerShell#14692](https://github.com/PowerShell/PowerShell/pull/14692)
- [lidge-jun/cli-jaw@7715311242](https://github.com/lidge-jun/cli-jaw/commit/77153112420acaadd961defc6a2b9a170ee70d43)
- [PowerShell/PowerShell#15408](https://github.com/PowerShell/PowerShell/pull/15408)
- [lidge-jun/opencodex@9534c0c94b](https://github.com/lidge-jun/opencodex/commit/9534c0c94bbdb337a738704989cf7e8f813db47c)
