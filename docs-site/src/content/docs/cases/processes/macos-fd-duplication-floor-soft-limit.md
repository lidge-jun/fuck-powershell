---
title: "A descriptor duplication floor above the soft limit fails"
description: "INFERRED from the source: a test that duplicates a descriptor at a fixed floor of 900 can fail with EINVAL when the file descriptor soft limit is 256. The source identifies this as a macOS concern; no macOS failure run…"
fp: {"id":"macos-fd-duplication-floor-soft-limit","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · limit issue inferred from code and Linux validation"],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-einval","label":"einval"}],"mechanisms":[{"id":"mechanism-dup-floor-exceeds-rlimit","label":"dup floor exceeds rlimit"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644","label":"goat-si/goat@3621f4fe4b"},{"url":"https://github.com/goat-si/goat/blob/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644/crates/goat2-sandbox/src/limits.rs#L393-L411","label":"goat-si/goat: crates/goat2-sandbox/src/limits.rs"}],"summary":"INFERRED from the source: a test that duplicates a descriptor at a fixed floor of 900 can fail with EINVAL when the file descriptor soft limit is 256. The source identifies this as a macOS concern; no macOS failure run…","fixAnchor":"workaround","src":"cases/macos/processes/macos-fd-duplication-floor-soft-limit.md","related":[{"id":"macos-unix-socket-path-limit","category":"env-paths","title":"A long temporary directory makes Unix socket setup fail on macOS","os":["macos"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"git-windows-global-config-nul","category":"env-paths","title":"Git for Windows can reject NUL as the global config file","os":["windows"]}]}
---

## Symptom

INFERRED from the source: a test that duplicates a descriptor at a fixed floor of 900 can fail with `EINVAL` when the file descriptor soft limit is 256. The source identifies this as a macOS concern; no macOS failure run is recorded in the commit. A Linux run with the 256 limit passed after the change.

## Repro

Not run here. With `RLIMIT_NOFILE` set to 256, open a descriptor and call `fcntl(fd, F_DUPFD_CLOEXEC, 900)`. Inspect the return value and errno; the requested floor lies outside the allowed range.

## Cause

INFERRED from the code and limit: `F_DUPFD_CLOEXEC` must allocate a descriptor at or above its requested minimum, but the soft limit bounds descriptor numbers. A fixed floor that reaches or exceeds that bound cannot succeed.

## Workaround

Read `RLIMIT_NOFILE` and choose a floor below the current soft limit with enough space for the intended test slots; the project uses a limit-aware floor. Handle very low limits and occupied descriptor ranges explicitly rather than assuming spare slots exist.

## Sources

- [goat-si/goat@3621f4fe4b](https://github.com/goat-si/goat/commit/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644)
- [goat-si/goat: crates/goat2-sandbox/src/limits.rs](https://github.com/goat-si/goat/blob/3621f4fe4bfe8a12e049e5e8fc33775f27f3d644/crates/goat2-sandbox/src/limits.rs#L393-L411)
