---
title: "Accessibility can remain denied after an update despite an enabled setting"
description: "OBSERVED after a helper update on 2026-10-26: System Settings showed Accessibility enabled but the replacement helper was refused. Switching the row off and on restored access."
fp: {"id":"macos-accessibility-enabled-but-denied-after-update","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@954d304b9f7f24b5ac561d71181ffa04f473a4fb"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-stale-accessibility-grant","label":"stale accessibility grant"}],"mechanisms":[{"id":"mechanism-stale-accessibility-grant","label":"stale accessibility grant"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/954d304b9f7f24b5ac561d71181ffa04f473a4fb","label":"goat-si/goat@954d304b9f"},{"url":"https://github.com/goat-si/goat/blob/954d304b9f7f24b5ac561d71181ffa04f473a4fb/docs/user/computer-use.md#L135-L146","label":"goat-si/goat: docs/user/computer-use.md"}],"summary":"OBSERVED after a helper update on 2026-10-26: System Settings showed Accessibility enabled but the replacement helper was refused. Switching the row off and on restored access.","fixAnchor":"workaround","src":"cases/macos/permissions/macos-accessibility-enabled-but-denied-after-update.md","related":[]}
---

## Symptom

OBSERVED after a helper update on 2026-10-26: System Settings showed Accessibility enabled but the replacement helper was refused. Switching the row off and on restored access.

## Repro

After replacing an Accessibility helper, compare its enabled row in Privacy & Security with an actual accessibility tree read. This was observed in one update; the source does not provide a deterministic reproduction and it was not rerun here.

## Cause

A displayed grant and the actual ability to read a tree can disagree. The reason for this stale state is unknown: the source explicitly says a path change as trigger was unproven.

## Workaround

In Privacy & Security → Accessibility, switch the affected helper off and on, then retry a real tree read. The recorded workaround restored this instance; it does not prevent recurrence.

## Sources

- [goat-si/goat@954d304b9f](https://github.com/goat-si/goat/commit/954d304b9f7f24b5ac561d71181ffa04f473a4fb)
- [goat-si/goat: docs/user/computer-use.md](https://github.com/goat-si/goat/blob/954d304b9f7f24b5ac561d71181ffa04f473a4fb/docs/user/computer-use.md#L135-L146)
