---
id: typescript-emitted-cli-loses-executable-bit
title: "a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link"
category: versions
os: [macos]
failure: hard-error
context: [interactive, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · commit reports a zsh failure without identifying the host OS or recording a run"
refs:
  - https://github.com/lidge-ai/ima2-gen/commit/973da1bd0b501fe317e1957aadb368fd6f3ad6ce
  - https://github.com/lidge-ai/ima2-gen/blob/973da1bd0b501fe317e1957aadb368fd6f3ad6ce/scripts/fix-shebangs.mjs#L21-L35
ontology:
  affects: [env-macos]
  manifests_as: [error-cli-permission-denied]
  caused_by: [mechanism-typescript-output-mode]
  mitigated_by: [workaround-restore-cli-executable-mode]
---

# a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link

## Symptom

The commit reports a global npm bin symlink resolving to a non-executable emitted CLI and zsh reporting `permission denied`. The emitted entry in that build had mode 0644.

## Repro

Not rerun here. Emit a CLI entry file with TypeScript, inspect its mode with `ls -l`, and execute a link to it from zsh. The issue requires the emitted target to lack execute permission; do not assume every compiler or build setup emits identical permissions.

## Cause

A POSIX shell follows the npm bin link to the target, which must be executable. In this build the post-build script restored the shebang but did not restore the executable bit.

## Workaround

After emitting the CLI, ensure the actual entry file has a valid interpreter line and `chmod 755` on the intended entry. Verify the packaged file and invoke the installed bin link.
