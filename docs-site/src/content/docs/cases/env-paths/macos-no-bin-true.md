---
title: "Hard-coding /bin/true can fail on macOS"
description: "A test that spawns /bin/true may fail to launch on macOS. The GOAT commit states that macOS has no /bin/true and changes a test binary to /usr/bin/true; it contains no failing run or macOS version, so the failure is…"
fp: {"id":"macos-no-bin-true","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · commit asserts path difference but contains no failing run"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-platform-executable-layout","label":"platform executable layout"}],"fixes":[{"id":"workaround-macos-true-path","label":"macos true path"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24","label":"goat-si/goat@e39ca1c6bb"},{"url":"https://github.com/goat-si/goat/blob/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24/crates/goat2-engine-claude/src/probe.rs#L1365-L1371","label":"goat-si/goat: crates/goat2-engine-claude/src/probe.rs"}],"summary":"A test that spawns /bin/true may fail to launch on macOS. The GOAT commit states that macOS has no /bin/true and changes a test binary to /usr/bin/true; it contains no failing run or macOS version, so the failure is…","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-no-bin-true.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

A test that spawns `/bin/true` may fail to launch on macOS. The GOAT commit states that macOS has no `/bin/true` and changes a test binary to `/usr/bin/true`; it contains no failing run or macOS version, so the failure is INFERRED, not observed in the cited evidence.

## Repro

On the target Mac, inspect the executable paths (not run here):

```sh
ls -l /bin/true /usr/bin/true
```

A direct spawn of a missing absolute path fails before the no-op command can run; shell builtins do not make that absolute path exist.

## Cause

INFERRED: a hard-coded Linux filesystem location was assumed to exist on macOS as well. Executable locations differ across operating systems and installations.

## Workaround

The cited test switches to `/usr/bin/true` for the macOS-compatible probe. For portable code resolve a suitable executable for the target environment and handle a missing executable explicitly.

## Sources

- [goat-si/goat@e39ca1c6bb](https://github.com/goat-si/goat/commit/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24)
- [goat-si/goat: crates/goat2-engine-claude/src/probe.rs](https://github.com/goat-si/goat/blob/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24/crates/goat2-engine-claude/src/probe.rs#L1365-L1371)
