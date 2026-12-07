---
title: "Splitting a process command at spaces can misidentify its executable"
description: "OBSERVED on macOS 26.6.2: a process inventory reported 15 Electron helpers as CLI clients. A path under Codex Framework.framework was cut at the space, leaving a basename that matched the CLI name. The issue concerns a…"
fp: {"id":"macos-process-argv-spaces","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26.6.2 arm64 · lidge-jun/opencodex#6291"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-ambiguous-executable-path","label":"ambiguous executable path"}],"mechanisms":[{"id":"mechanism-whitespace-command-ambiguity","label":"whitespace command ambiguity"}],"fixes":[{"id":"workaround-executable-identity-field","label":"executable identity field"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/6291","label":"lidge-jun/opencodex#6291"},{"url":"https://github.com/lidge-jun/opencodex/pull/6393","label":"lidge-jun/opencodex#6393"}],"summary":"OBSERVED on macOS 26.6.2: a process inventory reported 15 Electron helpers as CLI clients. A path under Codex Framework.framework was cut at the space, leaving a basename that matched the CLI name. The issue concerns a…","fixAnchor":"workaround","src":"cases/macos/processes/macos-process-argv-spaces.md","related":[{"id":"unquoted-run-executable-path","category":"args-quoting","title":"An unquoted Windows Run entry makes an executable path with spaces ambiguous","os":["windows"]}]}
---

## Symptom

OBSERVED on macOS 26.6.2: a process inventory reported 15 Electron helpers as CLI clients. A path under `Codex Framework.framework` was cut at the space, leaving a basename that matched the CLI name. The issue concerns a diagnostic list; its destructive restart selector used a different, narrower matcher.

## Repro

Given a flattened command beginning `/Applications/Codex.app/Contents/Frameworks/Codex Framework.framework/...`, split on whitespace and take the first token. The apparent basename becomes `Codex`, not the real helper executable. The issue records both the live process list and a direct classifier check. Not rerun here.

## Cause

A space is legal inside an executable path. A flattened command string does not necessarily preserve an unambiguous boundary between the path and the arguments; splitting on whitespace invents one.

## Workaround

Use an independently obtained executable path or a process API that retains argument boundaries, and classify that identity. Do not assume shell-style quoting is present in a process listing. The report tracks a diagnostic fix in PR 6393.

## Sources

- [lidge-jun/opencodex#6291](https://github.com/lidge-jun/opencodex/issues/6291)
- [lidge-jun/opencodex#6393](https://github.com/lidge-jun/opencodex/pull/6393)
