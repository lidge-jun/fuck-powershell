---
title: "a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link"
description: "The commit reports a global npm bin symlink resolving to a non-executable emitted CLI and zsh reporting permission denied. The emitted entry in that build had mode 0644."
fp: {"id":"typescript-emitted-cli-loses-executable-bit","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · commit reports a zsh failure without identifying the host OS or recording a run"],"failure":"hard-error","context":["interactive","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-cli-permission-denied","label":"cli permission denied"}],"mechanisms":[{"id":"mechanism-typescript-output-mode","label":"typescript output mode"}],"fixes":[{"id":"workaround-restore-cli-executable-mode","label":"restore cli executable mode"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-ai/ima2-gen/commit/973da1bd0b501fe317e1957aadb368fd6f3ad6ce","label":"lidge-ai/ima2-gen@973da1bd0b"},{"url":"https://github.com/lidge-ai/ima2-gen/blob/973da1bd0b501fe317e1957aadb368fd6f3ad6ce/scripts/fix-shebangs.mjs#L21-L35","label":"lidge-ai/ima2-gen: scripts/fix-shebangs.mjs"}],"summary":"The commit reports a global npm bin symlink resolving to a non-executable emitted CLI and zsh reporting permission denied. The emitted entry in that build had mode 0644.","fixAnchor":"workaround","src":"cases/macos/versions/typescript-emitted-cli-loses-executable-bit.md","related":[]}
---

## Symptom

The commit reports a global npm bin symlink resolving to a non-executable emitted CLI and zsh reporting `permission denied`. The emitted entry in that build had mode 0644.

## Repro

Not rerun here. Emit a CLI entry file with TypeScript, inspect its mode with `ls -l`, and execute a link to it from zsh. The issue requires the emitted target to lack execute permission; do not assume every compiler or build setup emits identical permissions.

## Cause

A POSIX shell follows the npm bin link to the target, which must be executable. In this build the post-build script restored the shebang but did not restore the executable bit.

## Workaround

After emitting the CLI, ensure the actual entry file has a valid interpreter line and `chmod 755` on the intended entry. Verify the packaged file and invoke the installed bin link.

## Sources

- [lidge-ai/ima2-gen@973da1bd0b](https://github.com/lidge-ai/ima2-gen/commit/973da1bd0b501fe317e1957aadb368fd6f3ad6ce)
- [lidge-ai/ima2-gen: scripts/fix-shebangs.mjs](https://github.com/lidge-ai/ima2-gen/blob/973da1bd0b501fe317e1957aadb368fd6f3ad6ce/scripts/fix-shebangs.mjs#L21-L35)
