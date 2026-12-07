---
title: "A Windows link target containing dot dot can resolve differently from POSIX"
description: "OBSERVED: the commit reports measured Windows behavior: \"Windows normalizes .. lexically across junctions/reparse points and even past missing components\". The change adds separate host-specific resolution. It does not…"
fp: {"id":"windows-dotdot-reparse-lexical","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-win32-path-normalization","label":"win32 path normalization"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9","label":"lidge-jun/opencodex@9a61bd96b9"},{"url":"https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/src/codex/catalog/heal-observation.ts#L29-L44","label":"lidge-jun/opencodex: src/codex/catalog/heal-observation.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/tests/codex-integration/codex-catalog-self-heal.test.ts#L713-L733","label":"lidge-jun/opencodex: tests/codex-integration/codex-catalog-self-heal.test.ts"}],"summary":"OBSERVED: the commit reports measured Windows behavior: \"Windows normalizes .. lexically across junctions/reparse points and even past missing components\". The change adds separate host-specific resolution. It does not…","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-dotdot-reparse-lexical.md","related":[{"id":"windows-rooted-path-current-drive","category":"env-paths","title":"A rooted Windows path can still depend on the current drive","os":["windows"]},{"id":"canonicalize-verbatim-path","category":"env-paths","title":"Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path","os":["windows"]},{"id":"test-path-trailing-whitespace","category":"env-paths","title":"Test-Path says True for a path with trailing whitespace that Node cannot open","os":["windows"]},{"id":"esm-is-main-file-url","category":"env-paths","title":"the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing","os":["windows","macos"]},{"id":"basename-split-slash-only","category":"parsing","title":"your allowlist matches on a basename computed with split slash, so every Windows client silently bypasses it","os":["windows","macos","linux"]}]}
---

## Symptom

OBSERVED: the commit reports measured Windows behavior: "Windows normalizes .. lexically across junctions/reparse points and even past missing components". The change adds separate host-specific resolution. It does not identify an end-user error.

## Repro

Build a disposable tree with `a/catalog.json` containing `A` and `b/subdir` plus `b/catalog.json` containing `B`. Create `a/bridge` as a directory junction to `b/subdir` on Windows (a directory symlink on POSIX), then create `a/link.json` as a file symlink with the literal relative target `bridge/../catalog.json`. Read `a/link.json` using Node `readFileSync`. The cited test expects `A` on Windows and `B` on POSIX. Creating a file symlink on Windows may require Developer Mode or privilege; this standalone sketch has not been run in this lane.

## Cause

Windows and POSIX can apply dot-dot normalization at different points relative to reparse-point traversal; a lexical simulation of POSIX traversal may select another parent.

## Workaround

Use the platform filesystem traversal semantics for the actual operation. Preserve uncertainty on failed reads and revalidate path evidence when security depends on it.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Sources

- [lidge-jun/opencodex@9a61bd96b9](https://github.com/lidge-jun/opencodex/commit/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9)
- [lidge-jun/opencodex: src/codex/catalog/heal-observation.ts](https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/src/codex/catalog/heal-observation.ts#L29-L44)
- [lidge-jun/opencodex: tests/codex-integration/codex-catalog-self-heal.test.ts](https://github.com/lidge-jun/opencodex/blob/9a61bd96b91da804ebc5ac8303a14b8988a8f6a9/tests/codex-integration/codex-catalog-self-heal.test.ts#L713-L733)
