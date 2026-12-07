---
title: "a localized date containing a closing parenthesis can break a cmd batch block"
description: "parsing landmine — hard-error (both)"
sidebar:
  label: "CMD date parentheses break block"
---

<p class="case-eyebrow">parsing · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#cmd-percent-expansion-block-syntax">cmd-percent-expansion-block-syntax</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">cmd, windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">UNEXPECTED AT THIS TIME</span></div><div class="row"><span class="k">Mechanism</span><span class="v">cmd percent expansion block syntax</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">batch logging outside block</span></span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/8a3a7762fe84070df37aa8e876d793580db444b4>
- <https://github.com/lidge-jun/opencodex/blob/09cd45daa57afdb965c5281d286bbdcd7350f04d/src/service/windows-taskxml.ts#L101-L115>
- <https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/src/service/windows-taskxml.ts#L101-L125>
- <https://github.com/lidge-jun/opencodex/blob/8a3a7762fe84070df37aa8e876d793580db444b4/tests/windows/windows-service-wrappers.test.ts#L199-L243>
