---
title: "a localized date containing a closing parenthesis can break a cmd batch block"
description: "OBSERVED: OpenCodex's fix commit reports that its Windows service wrapper aborted before launching Bun on every start when the short date contained parentheses, including Korean and Japanese examples. It attributes the…"
fp: {"id":"cmd-date-parentheses-break-block","category":"parsing","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script"],"source":"first-party","repro":"historical","affects":[{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[{"id":"error-unexpected-at-this-time","label":"unexpected at this time"}],"mechanisms":[{"id":"mechanism-cmd-percent-expansion-block-syntax","label":"cmd percent expansion block syntax"}],"fixes":[{"id":"workaround-batch-logging-outside-block","label":"batch logging outside block"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/8a3a7762fe84070df37aa8e876d793580db444b4","label":"lidge-jun/opencodex@8a3a7762fe"},{"url":"https://github.com/lidge-jun/opencodex/blob/09cd45daa57afdb965c5281d286bbdcd7350f04d/src/service/windows-taskxml.ts#L101-L115","label":"lidge-jun/opencodex: src/service/windows-taskxml.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/src/service/windows-taskxml.ts#L101-L125","label":"lidge-jun/opencodex: src/service/windows-taskxml.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/tests/windows/windows-service-wrappers.test.ts#L199-L243","label":"lidge-jun/opencodex: tests/windows/windows-service-wrappers.test.ts"}],"summary":"OBSERVED: OpenCodex's fix commit reports that its Windows service wrapper aborted before launching Bun on every start when the short date contained parentheses, including Korean and Japanese examples. It attributes the…","fixAnchor":"workaround","src":"cases/windows/parsing/cmd-date-parentheses-break-block.md","related":[{"id":"cmd-bom-displaces-label","category":"encoding","title":"a BOM is not whitespace, so it turns a batch label into a command and the next token is read as redirection","os":["windows"]}]}
---

## Symptom

OBSERVED: OpenCodex's fix commit reports that its Windows service wrapper aborted before launching Bun on every start when the short date contained parentheses, including Korean and Japanese examples. It attributes the abort to `%DATE%` in parenthesized batch blocks. It does not record the exact error text or Windows version. INFERRED: cmd normally reports a stray closing parenthesis as "... was unexpected at this time." and stops parsing the block.

## Repro

The following is an INFERRED minimal reproduction, not the original observed run. Save it as `date-block.cmd` and run `cmd /d /c date-block.cmd`. The explicit `DATE` variable shadows cmd's dynamic date, making the example independent of the machine's locale.

```bat
@echo off
setlocal DisableDelayedExpansion
set "DATE=2026-09-30(day)"
if 1==1 (
  echo [%DATE%] starting
  echo child would start
)
```

The closing parenthesis in the expanded value can terminate the block early, disrupting parsing. To compare, move the timestamped echo to a top-level label as below. The commit's Windows-only tests supply date strings through the environment and exercise the fixed generated wrapper; their presence alone does not establish a fresh test run here.

## Cause

INFERRED from the commit and its change: cmd expands `%DATE%` while processing the parenthesized block. A `)` in the expanded date can be interpreted as block syntax instead of ordinary echo text. Locale and user date-format settings determine the actual date text; the problem is not limited to a particular language.

## Workaround

Keep the timestamp expansion outside the block. The fix redirects the conditional path to a label and logs there:

```bat
@echo off
setlocal DisableDelayedExpansion
set "DATE=2026-09-30(day)"
if 1==1 goto log_start
goto done
:log_start
echo [%DATE%] starting
echo child would start
:done
```

For the installed OpenCodex wrapper, the commit says to run `ocx service repair` after upgrading so that it regenerates the script. The code retains disabled delayed expansion, which matters for paths containing exclamation marks.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@8a3a7762fe](https://github.com/lidge-jun/opencodex/commit/8a3a7762fe84070df37aa8e876d793580db444b4)
- [lidge-jun/opencodex: src/service/windows-taskxml.ts](https://github.com/lidge-jun/opencodex/blob/09cd45daa57afdb965c5281d286bbdcd7350f04d/src/service/windows-taskxml.ts#L101-L115)
- [lidge-jun/opencodex: src/service/windows-taskxml.ts](https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/src/service/windows-taskxml.ts#L101-L125)
- [lidge-jun/opencodex: tests/windows/windows-service-wrappers.test.ts](https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/tests/windows/windows-service-wrappers.test.ts#L199-L243)
