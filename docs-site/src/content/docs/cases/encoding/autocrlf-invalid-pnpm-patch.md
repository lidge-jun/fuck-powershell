---
title: "Git CRLF checkout can make pnpm reject a dependency patch"
description: "OBSERVED: the cited .gitattributes comment reports that pnpm refuses patches/.patch with ERRPNPMINVALIDPATCH when core.autocrlf=true converts checkout lines. The commit message records 132 CRLF lines in a patch before…"
fp: {"id":"autocrlf-invalid-pnpm-patch","category":"encoding","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-git","label":"git"}],"failsAs":[{"id":"error-pnpm-invalid-patch","label":"pnpm invalid patch"}],"mechanisms":[{"id":"mechanism-git-checkout-eol","label":"git checkout eol"}],"fixes":[{"id":"workaround-gitattributes-eol-lf","label":"gitattributes eol lf"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/b4affab6533c80192a5b8543ec7975b12e3b96d6","label":"goat-si/goat@b4affab653"},{"url":"https://github.com/goat-si/goat/blob/b4affab6533c80192a5b8543ec7975b12e3b96d6/.gitattributes#L1-L7","label":"goat-si/goat: .gitattributes"},{"url":"https://github.com/LilMGenius/paperthin/commit/13e63121175a1a348102042c8dd691f52fef8cc9","label":"LilMGenius/paperthin@13e6312117"},{"url":"https://github.com/LilMGenius/paperthin/blob/13e63121175a1a348102042c8dd691f52fef8cc9/skills/coil/re0-tutorial/scripts/attempt.mjs#L36-L46","label":"LilMGenius/paperthin: skills/coil/re0-tutorial/scripts/attempt.mjs"}],"summary":"OBSERVED: the cited .gitattributes comment reports that pnpm refuses patches/.patch with ERRPNPMINVALIDPATCH when core.autocrlf=true converts checkout lines. The commit message records 132 CRLF lines in a patch before…","fixAnchor":"workaround","src":"cases/windows/encoding/autocrlf-invalid-pnpm-patch.md","related":[]}
---

## Symptom

OBSERVED: the cited `.gitattributes` comment reports that pnpm refuses `patches/*.patch` with `ERR_PNPM_INVALID_PATCH` when `core.autocrlf=true` converts checkout lines. The commit message records 132 CRLF lines in a patch before the change and zero after it. It also mentions a shell script; that is a separate consumer.

## Repro

Historical mechanism sketch, not run in this lane: on Windows with Git, Node and pnpm, create a small package, add a dependency such as `is-number`, and use `pnpm patch is-number` to edit an actual line in its extracted package. Run `pnpm patch-commit` on the directory printed by pnpm, then commit the resulting manifest, lockfile and LF patch to Git. In a fresh clone made with `git -c core.autocrlf=true clone <local-repository> <clone>`, inspect the patch bytes for CRLF and run `pnpm install --frozen-lockfile`. Compare a fresh clone configured with LF checkout using a `.gitattributes` rule committed before cloning. Record the pnpm version and actual output: the source does not establish that every pnpm version or every patch fails.

## Cause

INFERRED: checkout conversion changes the patch bytes presented to pnpm; a patch application sensitive to those bytes can reject a hunk. The cited source reports the correlation and error but does not identify the exact parser or matching rule.

The same conversion breaks anything that hashes the working tree. paperthin normalizes line endings before computing a content digest so that "a CRLF checkout equals an LF one" (commit 13e6312); without that, the same commit produces different digests on a Windows checkout with autocrlf than on Linux.

## Workaround

Pin LF for patch files in `.gitattributes`, for example `*.patch text eol=lf`, then refresh the working tree and install again. The cited repository instead sets `* text=auto eol=lf`, with explicit CRLF exceptions for `.cmd` and `.bat` files. Check existing files and attributes before applying a broad rule.

## Verification note

No Windows reproduction was run in this lane. The cited commit reports the error and line-ending counts; it does not provide a complete standalone fixture or establish an affected pnpm version range.

## Sources

- [goat-si/goat@b4affab653](https://github.com/goat-si/goat/commit/b4affab6533c80192a5b8543ec7975b12e3b96d6)
- [goat-si/goat: .gitattributes](https://github.com/goat-si/goat/blob/b4affab6533c80192a5b8543ec7975b12e3b96d6/.gitattributes#L1-L7)
- [LilMGenius/paperthin@13e6312117](https://github.com/LilMGenius/paperthin/commit/13e63121175a1a348102042c8dd691f52fef8cc9)
- [LilMGenius/paperthin: skills/coil/re0-tutorial/scripts/attempt.mjs](https://github.com/LilMGenius/paperthin/blob/13e63121175a1a348102042c8dd691f52fef8cc9/skills/coil/re0-tutorial/scripts/attempt.mjs#L36-L46)
