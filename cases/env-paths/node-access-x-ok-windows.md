---
id: node-access-x-ok-windows
title: "Node X OK does not test a POSIX execute bit on Windows"
category: env-paths
versions: "both"
failure: silent
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/88c4f1561a9a97856d132439000632ded869715b
  - https://github.com/lidge-jun/opencodex/blob/88c4f1561a9a97856d132439000632ded869715b/tests/claude-shell-hook.test.ts#L86-L98
ontology:
  affects: [env-windows, runtime-node]
  caused_by: [mechanism-node-access-x-ok-windows]
---

# Node X OK does not test a POSIX execute bit on Windows

## Symptom

OBSERVED: the commit says the Windows CI fixture expected a 0644 file to be non-executable, but `accessSync(path, X_OK)` succeeds because Windows does not have the POSIX execute bit; the test is skipped on Windows.

## Repro

Create a disposable file with Node `fs.writeFileSync('probe.txt', 'x', {mode: 0o644})`, then call `fs.accessSync('probe.txt', fs.constants.X_OK)`. Compare the result on Windows and a POSIX system where the mode is applied. This standalone sketch is inferred and has not been run here.

## Cause

Windows Node access checks do not implement the POSIX execute mode bit, so passing X_OK is not proof that the file can be launched as a program.

## Workaround

Use platform-appropriate executable discovery and handle process-launch failures. Do not use a POSIX mode bit as a Windows executability test.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
