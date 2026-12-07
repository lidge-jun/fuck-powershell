---
title: "An invalid UTF-8 filename fixture fails on macOS APFS"
description: "OBSERVED: a worktree test attempting to create a filename containing byte ff failed with EILSEQ (macOS error 92) before its actual assertion on APFS."
fp: {"id":"macos-apfs-non-utf8-filenames","category":"encoding","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@b37377ce27"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-eilseq","label":"eilseq"}],"mechanisms":[{"id":"mechanism-apfs-filename-encoding","label":"apfs filename encoding"}],"fixes":[{"id":"workaround-skip-invalid-filename-fixture","label":"skip invalid filename fixture"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/b37377ce27fb7e972457b1212c03ddc1a9e7882b","label":"goat-si/goat@b37377ce27"},{"url":"https://github.com/goat-si/goat/blob/b37377ce27fb7e972457b1212c03ddc1a9e7882b/crates/goat2-host/src/worktree/carry/capture.rs#L905-L920","label":"goat-si/goat: crates/goat2-host/src/worktree/carry/capture.rs"}],"summary":"OBSERVED: a worktree test attempting to create a filename containing byte ff failed with EILSEQ (macOS error 92) before its actual assertion on APFS.","fixAnchor":"workaround","src":"cases/macos/encoding/macos-apfs-non-utf8-filenames.md","related":[]}
---

## Symptom

OBSERVED: a worktree test attempting to create a filename containing byte `ff` failed with EILSEQ (macOS error 92) before its actual assertion on APFS.

## Repro

In a disposable APFS test directory, the test calls Rust `std::fs::write(dir.join(OsStr::from_bytes(b"invalid\xff")), b"x")` with `std::os::unix::ffi::OsStrExt` imported. Not rerun here.

## Cause

On the reported APFS system the filesystem rejects the invalid UTF-8 filename itself, so the fixture cannot reach the code being tested.

## Workaround

The test now returns early only for macOS error 92 and propagates other fixture errors. Exercise the invalid-byte case on a filesystem that supports it.

## Sources

- [goat-si/goat@b37377ce27](https://github.com/goat-si/goat/commit/b37377ce27fb7e972457b1212c03ddc1a9e7882b)
- [goat-si/goat: crates/goat2-host/src/worktree/carry/capture.rs](https://github.com/goat-si/goat/blob/b37377ce27fb7e972457b1212c03ddc1a9e7882b/crates/goat2-host/src/worktree/carry/capture.rs#L905-L920)
