---
title: "Process start time strings differ across locale and time zone"
description: "OBSERVED in a regression on an unrecorded host OS: a process ownership check refused to replace its own host when the host and app used different locale and time zone settings. The commit reports that the regression…"
fp: {"id":"ps-lstart-locale-timezone-mismatch","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · regression host OS not recorded"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-ps","label":"ps"}],"failsAs":[{"id":"error-identity-check-refusal","label":"identity check refusal"}],"mechanisms":[{"id":"mechanism-ps-local-time-rendering","label":"ps local time rendering"}],"fixes":[{"id":"workaround-fixed-ps-locale-timezone","label":"fixed ps locale timezone"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99","label":"goat-si/goat@06d1ecbdf3"},{"url":"https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostOwnership.ts#L22-L40","label":"goat-si/goat: apps/desktop/src/hostOwnership.ts"},{"url":"https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostAttach.test.ts#L770-L797","label":"goat-si/goat: apps/desktop/src/hostAttach.test.ts"}],"summary":"OBSERVED in a regression on an unrecorded host OS: a process ownership check refused to replace its own host when the host and app used different locale and time zone settings. The commit reports that the regression…","fixAnchor":"workaround","src":"cases/macos/processes/ps-lstart-locale-timezone-mismatch.md","related":[]}
---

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

## Sources

- [goat-si/goat@06d1ecbdf3](https://github.com/goat-si/goat/commit/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99)
- [goat-si/goat: apps/desktop/src/hostOwnership.ts](https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostOwnership.ts#L22-L40)
- [goat-si/goat: apps/desktop/src/hostAttach.test.ts](https://github.com/goat-si/goat/blob/06d1ecbdf3e6d99f6bb4771127740ef8ba2c0a99/apps/desktop/src/hostAttach.test.ts#L770-L797)
