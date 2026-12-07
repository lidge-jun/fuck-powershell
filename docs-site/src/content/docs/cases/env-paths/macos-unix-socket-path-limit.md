---
title: "A long temporary directory makes Unix socket setup fail on macOS"
description: "OBSERVED: server and desktop tests on macOS failed with listen/connect EINVAL after a per-test sandbox was nested under the long per-user temporary directory."
fp: {"id":"macos-unix-socket-path-limit","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@72f7ebf395"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-einval","label":"einval"}],"mechanisms":[{"id":"mechanism-unix-socket-address-length","label":"unix socket address length"}],"fixes":[{"id":"workaround-short-socket-parent","label":"short socket parent"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/72f7ebf395cb194bdfc208e6193cd62732ed8666","label":"goat-si/goat@72f7ebf395"},{"url":"https://github.com/goat-si/goat/blob/72f7ebf395cb194bdfc208e6193cd62732ed8666/packages/shared/src/testing/testTempSandbox.ts#L16-L29","label":"goat-si/goat: packages/shared/src/testing/testTempSandbox.ts"}],"summary":"OBSERVED: server and desktop tests on macOS failed with listen/connect EINVAL after a per-test sandbox was nested under the long per-user temporary directory.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-unix-socket-path-limit.md","related":[{"id":"macos-fd-duplication-floor-soft-limit","category":"processes","title":"A descriptor duplication floor above the soft limit fails","os":["macos"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"git-windows-global-config-nul","category":"env-paths","title":"Git for Windows can reject NUL as the global config file","os":["windows"]}]}
---

## Symptom

OBSERVED: server and desktop tests on macOS failed with listen/connect EINVAL after a per-test sandbox was nested under the long per-user temporary directory.

## Repro

The reported setup uses a Unix socket inside a test-specific directory under `os.tmpdir()` on macOS. Add enough nested path components to exceed the socket address budget and attempt to listen. This illustrative procedure was not rerun here.

## Cause

The complete encoded socket path must fit in macOS's 104-byte `sun_path` field, including the terminator. A valid filesystem path may exceed this smaller socket limit.

## Workaround

The fix put the sandbox under `realpath(/tmp)` on macOS. The code falls back to `os.tmpdir()` if resolution fails, so the original limit can still be hit. Use a short trusted parent, create a private directory, and budget the full path in bytes; `/tmp` itself may resolve to a longer path.

## Sources

- [goat-si/goat@72f7ebf395](https://github.com/goat-si/goat/commit/72f7ebf395cb194bdfc208e6193cd62732ed8666)
- [goat-si/goat: packages/shared/src/testing/testTempSandbox.ts](https://github.com/goat-si/goat/blob/72f7ebf395cb194bdfc208e6193cd62732ed8666/packages/shared/src/testing/testTempSandbox.ts#L16-L29)
