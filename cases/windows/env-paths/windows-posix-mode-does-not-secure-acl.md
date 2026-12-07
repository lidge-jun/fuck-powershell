---
id: windows-posix-mode-does-not-secure-acl
title: "A POSIX mode on a secret file does not make its Windows ACL private"
category: env-paths
versions: "both"
failure: silent
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/007dbfd8950a6af778297b15c858863420e69171
  - https://github.com/lidge-jun/opencodex/blob/007dbfd8950a6af778297b15c858863420e69171/src/codex/installation-id.ts#L33-L50
ontology:
  affects: [env-windows, runtime-node]
  caused_by: [mechanism-windows-posix-mode-does-not-secure-acl]
---

# A POSIX mode on a secret file does not make its Windows ACL private

## Symptom

OBSERVED: the source says "Windows ignores POSIX mode 0600" and hardens the directory and file before writing secret bytes. It does not record an exposure.

## Repro

In a disposable directory with a deliberately inherited grant to a test principal, create a file with Node `fs.openSync(path, 'w', 0o600)` and inspect its permissions with `icacls`. Compare the DACL with the inherited grant. Use a non-sensitive file and controlled test principals. This standalone sketch has not been run here.

## Cause

Windows access is governed by the security descriptor and inherited DACL; the POSIX group and other bits in a Node creation mode do not encode a private Windows ACL.

## Workaround

Create and verify an appropriate protected DACL for the directory and file before writing secrets, preserving the principals required by the deployment. Fail closed if hardening fails.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.
