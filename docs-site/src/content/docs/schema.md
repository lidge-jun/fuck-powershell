---
title: Case schema
description: The YAML frontmatter schema every case must pass.
---

One markdown file per case at `cases/<os>/<category>/<id>.md`, validated by
`bun scripts/lint-cases.mjs` (the OS folder must match `os`: `windows`, `macos`, `linux`, `ios`, `android`, or
`cross-platform` for several; the category folder must match `category`).

```yaml
id: curl-alias                 # equals filename stem, unique
title: curl silently becomes Invoke-WebRequest
category: aliases              # 13 buckets incl permissions, processes, services
os: [windows]                  # optional; absent means [windows]
versions: "5.1"                # only when os includes windows: "5.1"|"7.x"|"both" — quoted (5.1 is a YAML float trap)
failure: misleading-error      # silent|hard-error|misleading-error
context: [agent, ci]           # subset of interactive|script|ci|agent
source: first-party            # first-party|third-party
repro: verified                # verified|historical
refs:                          # public URLs; third-party requires commit/PR
  - https://github.com/...
```

Body must contain `## Symptom`, `## Repro`, `## Cause`, `## Workaround`.

A macOS, Linux, iOS or Android case names its OS, where it applies, and where it was seen:

```yaml
os: [macos, linux]
applies:                       # every key optional
  macos: ">=15"                # macOS product version range
  distro: [ubuntu >=22.04]     # Linux: kernel, distro, init, libc, lsm
  session: [gui]               # any OS: arch, shell, session, env (env also: simulator, emulator, physical)
verified_on:                   # one per non-Windows OS: "<os> <facts> · <provenance>"
  - "macos 26.1 arm64 · goat-si/goat#4135"
  - "linux not-observed · same systemd mechanism, docs only"
```

Provenance is `owner/repo#n` or `owner/repo@sha` (which must also be in `refs`), an
https URL, or `first-party probe YYYY-MM-DD`. `not-observed` takes a free-text reason after
` · ` (the document or source it comes from) and is allowed only for a historical case or when
another OS of the case was observed.

`ios` and `android` are device platforms, with version ranges under `applies.ios` (iOS/iPadOS
release) and `applies.android` (Android release, not the API level). A case about driving one
(simctl, devicectl, adb, the Android SDK) names that platform even though the tool runs on a
desktop host, and states the host in its body; a lookup scoped to `macos`, `linux` or `windows`
therefore never returns it. Such a case names one OS.

Yes, the schema's own `versions` field is a PowerShell-grade landmine: unquoted
`5.1` parses as a float in YAML. The linter rejects it. We eat our own cooking.
