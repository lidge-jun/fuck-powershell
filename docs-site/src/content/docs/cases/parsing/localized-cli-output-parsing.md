---
title: "parsing schtasks or sc output works until the machine is not English, because Windows tools translate their column headings and status words"
description: "A status check that reads a built-in Windows tool's output reports the wrong thing on a machine whose system language is not English. The service is installed and your code says it is not; the task is running and your…"
fp: {"id":"localized-cli-output-parsing","category":"parsing","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"shell-cmd","label":"cmd"},{"id":"env-korean-codepage","label":"korean codepage"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[],"mechanisms":[{"id":"mechanism-localized-output","label":"localized output"}],"fixes":[{"id":"workaround-structured-output-not-text","label":"structured output not text"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/34","label":"lidge-jun/fuck-powershell#34"},{"url":"https://github.com/lidge-jun/opencodex/commit/1d9e196e7","label":"lidge-jun/opencodex@1d9e196e7"},{"url":"https://github.com/lidge-jun/opencodex/commit/cdc16e5a7","label":"lidge-jun/opencodex@cdc16e5a7"},{"url":"https://github.com/lidge-jun/opencodex/commit/438b8dcf4","label":"lidge-jun/opencodex@438b8dcf4"},{"url":"https://github.com/goat-si/goat/commit/b0b7b38da1dc4b19833d13f84eb907b1e2adfb63","label":"goat-si/goat@b0b7b38da1"},{"url":"https://github.com/lidge-jun/opencodex/commit/2cc403756e99e59b979a47ac3363645bb48c683b","label":"lidge-jun/opencodex@2cc403756e"},{"url":"https://github.com/lidge-jun/opencodex/commit/3c0ed3bc680a62257eb1cdaf4f4e6e1c399f7fb9","label":"lidge-jun/opencodex@3c0ed3bc68"},{"url":"https://github.com/lidge-jun/opencodex/commit/6556b7650344413a295f8de4a486624e2ec45ea1","label":"lidge-jun/opencodex@6556b76503"},{"url":"https://github.com/lidge-jun/opencodex/commit/aaccef7381d3f74ea688e43bd9507be3063a011d","label":"lidge-jun/opencodex@aaccef7381"},{"url":"https://github.com/lidge-jun/opencodex/commit/cc139c06bddcc460181f6371119d1c4ec5c32ed9","label":"lidge-jun/opencodex@cc139c06bd"},{"url":"https://github.com/lidge-jun/opencodex/commit/cdc16e5a789ba772cd072b0aaa6f66ae6a2c37d3","label":"lidge-jun/opencodex@cdc16e5a78"},{"url":"https://github.com/lidge-jun/opencodex/commit/fbb0f9b7cc41e7e20f61809ae4f271b6ef9c8c67","label":"lidge-jun/opencodex@fbb0f9b7cc"},{"url":"https://github.com/lidge-jun/opencodex/commit/fbd96c12f338daa4c21bd961c18e5a017844dc50","label":"lidge-jun/opencodex@fbd96c12f3"}],"summary":"A status check that reads a built-in Windows tool's output reports the wrong thing on a machine whose system language is not English. The service is installed and your code says it is not; the task is running and your…","fixAnchor":"workaround","src":"cases/windows/parsing/localized-cli-output-parsing.md","related":[]}
---

## Symptom

A status check that reads a built-in Windows tool's output reports the wrong
thing on a machine whose system language is not English. The service is
installed and your code says it is not; the task is running and your code decides
it is stale and reinstalls it — writing the same definition that failed the same
comparison, so the loop never terminates.

Nothing throws. Text was searched for a substring, the substring was not there,
and the absence was read as a fact about the system.

## Repro

On an English machine:

```
C:\> schtasks /Query /TN MyTask /FO LIST
TaskName:      \MyTask
Status:        Ready
```

On a Korean one, same task, same command:

```
C:\> schtasks /Query /TN MyTask /FO LIST
작업 이름:     \MyTask
상태:          준비
```

So the check inverts:

```js
out.includes("Ready")        // true on en-US, false everywhere else
out.includes("Running")      // same
```

`sc query`, `net`, `tasklist`, and `icacls` all localize the same way, and their
error text localizes too — so error CLASSIFICATION by message matching fails in
the same places.

## Cause

Windows built-in command-line tools are localized: the headings, the state words,
and the error messages are all translated to the system UI language. Only the
structure and the exit code are stable.

That makes any `includes("Ready")` a test of the machine's language rather than
of its state, and English is the one language where the bug is invisible.

There is a second, subtler version of this that survives translation: encoding
round-trips. Task Scheduler exports task XML with its own entity encoding, so a
needle you escaped yourself (`&quot;`) never matches the literal `"` the export
contains. Same failure shape — two spellings of one value compared as strings —
and it is permanent rather than locale-dependent.

## Workaround

Ask for structured output and parse the structure, not the prose:

```
schtasks /Query /TN MyTask /XML        # XML, element names are not translated
sc.exe query MyService                 # exit code 1060 = does not exist
Get-ScheduledTask -TaskName MyTask     # PowerShell objects, typed .State enum
```

Prefer, in order: an exit code, a typed object from a PowerShell cmdlet, XML or
JSON element names, and only then text. When you must compare XML values, decode
entities on both sides exactly once before comparing — and decode once, not
repeatedly, so `&amp;quot;` cannot impersonate a quote.

For liveness, do not parse a tool's opinion at all: check the thing itself. An
identity-verified probe of your own process answers the real question and is
immune to every translation.

Keep localized text out of user-facing output too. Echoing a decoded-wrong,
locale-specific line back to a user turns one bug into two.

---

`env-domain-principal` is the identity version of this mistake: trusting an
environment-derived string instead of resolving the real principal. This is the
output version — trusting a tool's prose instead of its structure.

## Sources

- [lidge-jun/fuck-powershell#34](https://github.com/lidge-jun/fuck-powershell/issues/34)
- [lidge-jun/opencodex@1d9e196e7](https://github.com/lidge-jun/opencodex/commit/1d9e196e7)
- [lidge-jun/opencodex@cdc16e5a7](https://github.com/lidge-jun/opencodex/commit/cdc16e5a7)
- [lidge-jun/opencodex@438b8dcf4](https://github.com/lidge-jun/opencodex/commit/438b8dcf4)
- [goat-si/goat@b0b7b38da1](https://github.com/goat-si/goat/commit/b0b7b38da1dc4b19833d13f84eb907b1e2adfb63)
- [lidge-jun/opencodex@2cc403756e](https://github.com/lidge-jun/opencodex/commit/2cc403756e99e59b979a47ac3363645bb48c683b)
- [lidge-jun/opencodex@3c0ed3bc68](https://github.com/lidge-jun/opencodex/commit/3c0ed3bc680a62257eb1cdaf4f4e6e1c399f7fb9)
- [lidge-jun/opencodex@6556b76503](https://github.com/lidge-jun/opencodex/commit/6556b7650344413a295f8de4a486624e2ec45ea1)
- [lidge-jun/opencodex@aaccef7381](https://github.com/lidge-jun/opencodex/commit/aaccef7381d3f74ea688e43bd9507be3063a011d)
- [lidge-jun/opencodex@cc139c06bd](https://github.com/lidge-jun/opencodex/commit/cc139c06bddcc460181f6371119d1c4ec5c32ed9)
- [lidge-jun/opencodex@cdc16e5a78](https://github.com/lidge-jun/opencodex/commit/cdc16e5a789ba772cd072b0aaa6f66ae6a2c37d3)
- [lidge-jun/opencodex@fbb0f9b7cc](https://github.com/lidge-jun/opencodex/commit/fbb0f9b7cc41e7e20f61809ae4f271b6ef9c8c67)
- [lidge-jun/opencodex@fbd96c12f3](https://github.com/lidge-jun/opencodex/commit/fbd96c12f338daa4c21bd961c18e5a017844dc50)
