---
title: "Windows stdout pipes do not support POSIX poll"
description: "OBSERVED: a GOAT source comment says Windows stdout pipes cannot be poll()ed; its implementation uses a bounded queue and a writer thread. It records no failed poll call or error string."
fp: {"id":"windows-pipes-cannot-use-posix-poll","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-pipe-not-posix-poll","label":"windows pipe not posix poll"}],"fixes":[{"id":"workaround-bounded-pipe-writer","label":"bounded pipe writer"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5","label":"goat-si/goat@d7dcc1e1ca"},{"url":"https://github.com/goat-si/goat/blob/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5/crates/goat2-screen-cell/src/protocol.rs#L69-L93","label":"goat-si/goat: crates/goat2-screen-cell/src/protocol.rs"}],"summary":"OBSERVED: a GOAT source comment says Windows stdout pipes cannot be poll()ed; its implementation uses a bounded queue and a writer thread. It records no failed poll call or error string.","fixAnchor":"workaround","src":"cases/windows/streams/windows-pipes-cannot-use-posix-poll.md","related":[]}
---

## Symptom

OBSERVED: a GOAT source comment says Windows stdout pipes cannot be poll()ed; its implementation uses a bounded queue and a writer thread. It records no failed poll call or error string.

## Repro

INFERRED probe, not run: on Windows with Python installed run python -c "import select; print(hasattr(select, 'poll'))" and compare with a Unix Python build. A missing poll prevents that POSIX readiness implementation from running unchanged. This probes Python API availability, not the behavior of a native pipe handle.

## Cause

INFERRED: Windows pipe handles are not POSIX pollable file descriptors. Socket readiness APIs cannot be assumed to accept anonymous pipe handles.

## Workaround

Use a bounded queue feeding a dedicated writer thread and track deadlines and errors as in the cited source. A deadline does not itself cancel an in-progress blocking write; arrange explicit shutdown and resource ownership.

## Verification note

No Windows reproduction was run. The source is a platform comment, not a captured failed poll call; the illustrative Python probe was not verified. Windows and PowerShell versions were not recorded.

## Sources

- [goat-si/goat@d7dcc1e1ca](https://github.com/goat-si/goat/commit/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5)
- [goat-si/goat: crates/goat2-screen-cell/src/protocol.rs](https://github.com/goat-si/goat/blob/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5/crates/goat2-screen-cell/src/protocol.rs#L69-L93)
