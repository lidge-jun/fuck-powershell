---
title: "A macOS login PATH without sbin can hide lsof"
description: "OBSERVED: a Mac login PATH omitted /usr/sbin; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although /usr/sbin/lsof existed."
fp: {"id":"macos-lsof-missing-from-path","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#656"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-macos-lsof-missing-from-path","label":"macos lsof missing from path"}],"mechanisms":[{"id":"mechanism-macos-lsof-missing-from-path","label":"macos lsof missing from path"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/656","label":"goat-si/goat#656"},{"url":"https://github.com/goat-si/goat/commit/d66af91c8e96fe1a21b06e7ca400da55c98302d8","label":"goat-si/goat@d66af91c8e"},{"url":"https://github.com/goat-si/goat/blob/d66af91c8e96fe1a21b06e7ca400da55c98302d8/packages/ssh/src/tunnel.ts#L2091-L2115","label":"goat-si/goat: packages/ssh/src/tunnel.ts"}],"summary":"OBSERVED: a Mac login PATH omitted /usr/sbin; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although /usr/sbin/lsof existed.","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-lsof-missing-from-path.md","related":[]}
---

## Symptom

OBSERVED: a Mac login PATH omitted `/usr/sbin`; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although `/usr/sbin/lsof` existed.

## Repro

Not run here: on a Mac where `/usr/sbin/lsof` exists, run `PATH=/usr/bin:/bin command -v lsof` in a shell and compare with `test -x /usr/sbin/lsof`.

## Cause

Command lookup searches PATH; the recorded login environment did not include the directory containing lsof. This listener probe also could not use Linux `/proc`.

## Workaround

The fix adds sbin directories, tries explicit lsof paths, and checks probe availability before stopping the old service.

## Sources

- [goat-si/goat#656](https://github.com/goat-si/goat/issues/656)
- [goat-si/goat@d66af91c8e](https://github.com/goat-si/goat/commit/d66af91c8e96fe1a21b06e7ca400da55c98302d8)
- [goat-si/goat: packages/ssh/src/tunnel.ts](https://github.com/goat-si/goat/blob/d66af91c8e96fe1a21b06e7ca400da55c98302d8/packages/ssh/src/tunnel.ts#L2091-L2115)
