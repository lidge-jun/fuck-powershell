---
id: macos-accessibility-enabled-but-denied-after-update
title: "Accessibility can remain denied after an update despite an enabled setting"
category: permissions
os: [macos]
failure: misleading-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@954d304b9f7f24b5ac561d71181ffa04f473a4fb"
refs:
  - https://github.com/goat-si/goat/commit/954d304b9f7f24b5ac561d71181ffa04f473a4fb
  - https://github.com/goat-si/goat/blob/954d304b9f7f24b5ac561d71181ffa04f473a4fb/docs/user/computer-use.md#L135-L146
ontology:
  affects: [env-macos]
  manifests_as: [error-stale-accessibility-grant]
  caused_by: [mechanism-stale-accessibility-grant]
---

# Accessibility can remain denied after an update despite an enabled setting

## Symptom

OBSERVED after a helper update on 2026-10-26: System Settings showed Accessibility enabled but the replacement helper was refused. Switching the row off and on restored access.

## Repro

After replacing an Accessibility helper, compare its enabled row in Privacy & Security with an actual accessibility tree read. This was observed in one update; the source does not provide a deterministic reproduction and it was not rerun here.

## Cause

A displayed grant and the actual ability to read a tree can disagree. The reason for this stale state is unknown: the source explicitly says a path change as trigger was unproven.

## Workaround

In Privacy & Security → Accessibility, switch the affected helper off and on, then retry a real tree read. The recorded workaround restored this instance; it does not prevent recurrence.
