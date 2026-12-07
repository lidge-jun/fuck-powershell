---
title: "macOS kills a program as malware when its file is replaced or moved right after it was started"
description: "An updater swaps a helper binary while something starts it. The freshly started process dies immediately, and the system log says syspolicyd was \"Terminating process due to Malware rejection\". The binary is correctly…"
fp: {"id":"syspolicyd-kills-binary-replaced-after-exec","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 · goat-si/goat#4135"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-malware-rejection-kill","label":"malware rejection kill"}],"mechanisms":[{"id":"mechanism-syspolicyd-first-exec-check","label":"syspolicyd first exec check"}],"fixes":[{"id":"workaround-stage-then-rename-before-exec","label":"stage then rename before exec"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4135","label":"goat-si/goat#4135"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L57","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"}],"summary":"An updater swaps a helper binary while something starts it. The freshly started process dies immediately, and the system log says syspolicyd was \"Terminating process due to Malware rejection\". The binary is correctly…","fixAnchor":"workaround","src":"cases/macos/permissions/syspolicyd-kills-binary-replaced-after-exec.md","related":[]}
---

## Symptom

An updater swaps a helper binary while something starts it. The freshly started process dies
immediately, and the system log says syspolicyd was "Terminating process due to Malware
rejection". The binary is correctly signed and notarized, so the message sends you looking for a
signing problem that does not exist.

## Repro

Measured on macOS 27.0: start a signed binary, and within about 0.3 s of the exec replace or move
its file (a rename-over of another build, or a move of its folder). The process is killed with the
malware rejection above. The same replacement a few seconds after the start does not kill it.

## Cause

On a program's first exec syspolicyd assesses the file on disk. If the file has been replaced or
moved before that check reads it, the check fails and the process is terminated as a malware
rejection. The window is short (about 0.3 s measured), so the failure shows up as a race in
updaters and in tests that rebuild a binary while it starts.

## Workaround

- Stage the new binary under a temporary name and move it into place with one rename before
  anything starts it; start programs only after the rename has returned.
- Never replace a file that another process may have just started from. For a running daemon,
  stop it, swap the file, then start it.

## Sources

- [goat-si/goat#4135](https://github.com/goat-si/goat/pull/4135)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L57)
