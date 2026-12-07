---
title: "A missing xdg-open emits an asynchronous spawn error"
description: "A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log…"
fp: {"id":"xdg-open-missing-headless","category":"env-paths","os":["linux"],"versions":null,"applies":{"session":["headless"]},"appliesSummary":"linux · session headless","verifiedOn":["linux not-observed · commit describes the failure; lidge-jun/opencodex@ff6916abcd"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-missing-opener-spawn-error","label":"missing opener spawn error"}],"fixes":[{"id":"workaround-handle-opener-spawn-error","label":"handle opener spawn error"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de","label":"lidge-jun/opencodex@ff6916abcd"},{"url":"https://github.com/lidge-jun/opencodex/blob/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de/src/open-url.ts#L12-L25","label":"lidge-jun/opencodex: src/open-url.ts"}],"summary":"A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log…","fixAnchor":"workaround","src":"cases/linux/env-paths/xdg-open-missing-headless.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"msys-path-to-native-process","category":"env-paths","title":"A shell drive path passed as data is not a native Windows path","os":["windows"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]}]}
---

## Symptom

A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log is recorded.

## Repro

With xdg-open absent from PATH, spawn it with Node without an `error` listener. Illustrative; not run here.

## Cause

INFERRED from the implementation: executable lookup fails with ENOENT and Node delivers that failure as an asynchronous child error event.

## Workaround

The fix attaches an error listener to prevent the unhandled error from terminating the process. A caller can also offer the URL for manual opening; installing xdg-utils may supply the command, but does not guarantee a working graphical session.

## Sources

- [lidge-jun/opencodex@ff6916abcd](https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de)
- [lidge-jun/opencodex: src/open-url.ts](https://github.com/lidge-jun/opencodex/blob/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de/src/open-url.ts#L12-L25)
