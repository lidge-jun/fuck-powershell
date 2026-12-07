---
title: "A long path fixture fails before the test reaches its assertion on macOS"
description: "OBSERVED: on macOS with Node 26.12.1, a test creating many long directory components failed at mkdir with ENAMETOOLONG before its cursor assertion. One report describes ten 240-character components."
fp: {"id":"macos-path-max-1024","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#2186"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-enametoolong","label":"enametoolong"}],"mechanisms":[{"id":"mechanism-posix-path-byte-limit","label":"posix path byte limit"}],"fixes":[{"id":"workaround-short-path-fixture","label":"short path fixture"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/2186","label":"goat-si/goat#2186"},{"url":"https://github.com/goat-si/goat/issues/2164","label":"goat-si/goat#2164"},{"url":"https://github.com/goat-si/goat/issues/2196","label":"goat-si/goat#2196"},{"url":"https://github.com/goat-si/goat/pull/2185","label":"goat-si/goat#2185"}],"summary":"OBSERVED: on macOS with Node 26.12.1, a test creating many long directory components failed at mkdir with ENAMETOOLONG before its cursor assertion. One report describes ten 240-character components.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-path-max-1024.md","related":[{"id":"createprocess-cmdline-32767","category":"args-quoting","title":"os error 206 says the filename is too long when the filename is fine — the command line hit the 32,767-character cap","os":["windows"]},{"id":"max-path-260","category":"env-paths","title":"the 260-character path limit is still there, the registry switch alone does not lift it, and the tree you created may be one nothing can delete","os":["windows"]}]}
---

## Symptom

OBSERVED: on macOS with Node 26.12.1, a test creating many long directory components failed at mkdir with ENAMETOOLONG before its cursor assertion. One report describes ten 240-character components.

## Repro

At the reported revision, run `cd apps/server && vp test run src/mcp/agentWorkspaceTerminal.test.ts -t 2059` on macOS. Not rerun here.

## Cause

The total path exceeded the reported macOS PATH_MAX of 1024 bytes. The shorter per-component names did not prevent the whole-path limit from being exceeded.

## Workaround

The fix shortened the fixture to three 200-character segments while retaining the cursor assertion; the issue reports a subsequent passing run on macOS. A synthetic listing was also proposed.

## Sources

- [goat-si/goat#2186](https://github.com/goat-si/goat/issues/2186)
- [goat-si/goat#2164](https://github.com/goat-si/goat/issues/2164)
- [goat-si/goat#2196](https://github.com/goat-si/goat/issues/2196)
- [goat-si/goat#2185](https://github.com/goat-si/goat/pull/2185)
