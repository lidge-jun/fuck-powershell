---
title: "a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks"
description: "After an update, a background helper that reads folders on an external SSD hangs: every open() on that volume blocks until someone clicks Allow on a privacy prompt. With nobody at the screen it blocks for as long as…"
fp: {"id":"tcc-grant-follows-binary-path","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 · goat-si/goat#4135"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-tcc-prompt-hang","label":"tcc prompt hang"},{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-tcc-path-identity","label":"tcc path identity"}],"fixes":[{"id":"workaround-stable-binary-path","label":"stable binary path"}],"unsafe":[{"id":"workaround-grant-full-disk-access","label":"grant full disk access"}],"refs":[{"url":"https://github.com/goat-si/goat/pull/4135","label":"goat-si/goat#4135"},{"url":"https://github.com/goat-si/goat/commit/026f8a2d53db1399e8e14e7d77b2fc037d606a1f","label":"goat-si/goat@026f8a2d53"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L61","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/commit/4fe5f08d069898f78c84ec74a533c4bde6949e5d","label":"goat-si/goat@4fe5f08d06"},{"url":"https://github.com/goat-si/goat/blob/45c2046e3b2d1e6ae76e05aa0c04e08644964be2/crates/goat2-engine-api/src/fs_gate.rs#L1-L8","label":"goat-si/goat: crates/goat2-engine-api/src/fs_gate.rs"},{"url":"https://github.com/goat-si/goat/commit/44b7372676acee58d8f3d448985050710d078055","label":"goat-si/goat@44b7372676"},{"url":"https://github.com/goat-si/goat/commit/50b90bb3ba2ec983d657c8b2f6b705a53f525760","label":"goat-si/goat@50b90bb3ba"},{"url":"https://github.com/goat-si/goat/commit/66f09060b89bed1f9d7661e56c4f9277103afacd","label":"goat-si/goat@66f09060b8"},{"url":"https://github.com/goat-si/goat/commit/c9b04c40a807908df55ebdc152d3fd33999fb78e","label":"goat-si/goat@c9b04c40a8"},{"url":"https://github.com/goat-si/goat/commit/d39f110dfb30f4d376470375569c3afc0c18e1de","label":"goat-si/goat@d39f110dfb"},{"url":"https://github.com/goat-si/goat/commit/dfb11490fdc76791a7452baec314cb1a04687626","label":"goat-si/goat@dfb11490fd"}],"summary":"After an update, a background helper that reads folders on an external SSD hangs: every open() on that volume blocks until someone clicks Allow on a privacy prompt. With nobody at the screen it blocks for as long as…","fixAnchor":"workaround","src":"cases/macos/permissions/tcc-grant-follows-binary-path.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]},{"id":"fsync-readonly-handle-eperm","category":"env-paths","title":"fsyncSync on a handle opened with 'r' throws EPERM on Windows, so a durable write that reopens read-only to flush fails only there","os":["windows"]}]}
---

## Symptom

After an update, a background helper that reads folders on an external SSD hangs: every
`open()` on that volume blocks until someone clicks Allow on a privacy prompt. With nobody at
the screen it blocks for as long as nobody comes (OBSERVED: about 100 minutes on GOAT 2's
nightly.20261207.2 update). A helper whose file was deleted by the update instead fails at once
with EPERM, and tccd logs "Failed to create Attribution Chain from message" in bursts.

## Repro

Measured on macOS 27.0 with a Developer ID signed command-line binary started as its own
responsible process, while `log stream --predicate 'subsystem == "com.apple.TCC"'` shows tccd's
"Handling access request ... binary_path=..." lines and verdicts:

1. Grant Files & Folders > Removable Volumes to the binary at path P and read a file on the
   external volume. Build another binary with the same signing identifier and team, put it at P:
   still allowed (no prompt).
2. Start the binary from P, rename its folder (P becomes Q) while it runs, then read the volume:
   tccd judges Q, has no grant for it, prompts, and `open()` blocks.
3. Start it from P, replace P in place with one rename-over of another build of the same
   identity: allowed.
4. Start it from P, delete P: `proc_pidpath` fails and every request is denied at once (EPERM),
   no prompt.

## Cause

For a command-line program TCC records a grant as its path plus its code-signing designated
requirement, not its bytes. A running program is judged at its current path, so an updater
that renames the version folder gives every running helper a new identity with no grant, and
one that deletes the old folder leaves a program TCC cannot attribute at all. For an external
disk sandboxd asks Full Disk Access first and then Removable Volumes; the prompt a person sees is
the Removable Volumes one.

## Workaround

- Run long-lived helpers from a stable path that updates do not rename or delete, and refresh
  that file with one rename-over of a build signed with the same identity. The grant survives
  (step 1 and 3).
- Do not move or delete the folder a running helper was started from; stop the helper first, or
  leave the old folder until it exits.
- When a prompt is expected, name the setting it actually asks for (Files & Folders > Removable
  Volumes or Network Volumes). Pointing people at Full Disk Access grants far more and still
  breaks at the next path change.

## Sources

- [goat-si/goat#4135](https://github.com/goat-si/goat/pull/4135)
- [goat-si/goat@026f8a2d53](https://github.com/goat-si/goat/commit/026f8a2d53db1399e8e14e7d77b2fc037d606a1f)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L61)
- [goat-si/goat@4fe5f08d06](https://github.com/goat-si/goat/commit/4fe5f08d069898f78c84ec74a533c4bde6949e5d)
- [goat-si/goat: crates/goat2-engine-api/src/fs_gate.rs](https://github.com/goat-si/goat/blob/45c2046e3b2d1e6ae76e05aa0c04e08644964be2/crates/goat2-engine-api/src/fs_gate.rs#L1-L8)
- [goat-si/goat@44b7372676](https://github.com/goat-si/goat/commit/44b7372676acee58d8f3d448985050710d078055)
- [goat-si/goat@50b90bb3ba](https://github.com/goat-si/goat/commit/50b90bb3ba2ec983d657c8b2f6b705a53f525760)
- [goat-si/goat@66f09060b8](https://github.com/goat-si/goat/commit/66f09060b89bed1f9d7661e56c4f9277103afacd)
- [goat-si/goat@c9b04c40a8](https://github.com/goat-si/goat/commit/c9b04c40a807908df55ebdc152d3fd33999fb78e)
- [goat-si/goat@d39f110dfb](https://github.com/goat-si/goat/commit/d39f110dfb30f4d376470375569c3afc0c18e1de)
- [goat-si/goat@dfb11490fd](https://github.com/goat-si/goat/commit/dfb11490fdc76791a7452baec314cb1a04687626)
