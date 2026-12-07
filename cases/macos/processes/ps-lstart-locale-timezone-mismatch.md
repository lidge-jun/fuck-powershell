---
id: ps-lstart-locale-timezone-mismatch
title: "Process start time strings differ across locale and time zone"
category: processes
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · regression host OS not recorded"
refs:
  - https://github.com/goat-si/goat/commit/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99
  - https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostOwnership.ts#L22-L40
  - https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostAttach.test.ts#L770-L797
ontology:
  affects: [env-macos]
  invokes: [command-ps]
  manifests_as: [error-identity-check-refusal]
  caused_by: [mechanism-ps-local-time-rendering]
  mitigated_by: [workaround-fixed-ps-locale-timezone]
---

# Process start time strings differ across locale and time zone

## Symptom

OBSERVED in a regression on an unrecorded host OS: a process ownership check refused to replace its own host when the host and app used different locale and time zone settings. The commit reports that the regression failed before the fix. The macOS-specific scenario is inferred from the Finder context; a macOS run was not recorded.

## Repro

Not run here. On a system with the relevant locales installed, compare the same process under two environments:

```sh
LANG=ja_JP.UTF-8 TZ=America/New_York ps -o lstart= -o comm= -p $$
LANG=ko_KR.UTF-8 TZ=Asia/Seoul ps -o lstart= -o comm= -p $$
```

## Cause

`ps` renders `lstart` as local date text. Locale and time zone differ between a shell-launched host and an app, so comparing their text can reject the same process. The commit's regression uses these two environments.

## Workaround

Set `LC_ALL=C` and `TZ=UTC` on every `ps` invocation participating in the identity comparison. Retain independent checks for a live process and PID reuse; normalization alone is not an ownership proof.
