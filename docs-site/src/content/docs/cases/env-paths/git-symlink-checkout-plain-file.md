---
title: "Git can check out a symbolic link as a plain file containing its target"
description: "OBSERVED: the audit source says Git with core.symlinks=false checks out a link as a plain file holding its target path. No incident or captured failure is recorded."
fp: {"id":"git-symlink-checkout-plain-file","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-git-symlink-checkout-plain-file","label":"git symlink checkout plain file"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/paperthin/commit/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd","label":"LilMGenius/paperthin@db1ffb038f"},{"url":"https://github.com/LilMGenius/paperthin/blob/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd/skills/breadth/re0-readme/scripts/audit.mjs#L583-L590","label":"LilMGenius/paperthin: skills/breadth/re0-readme/scripts/audit.mjs"}],"summary":"OBSERVED: the audit source says Git with core.symlinks=false checks out a link as a plain file holding its target path. No incident or captured failure is recorded.","fixAnchor":"workaround","src":"cases/windows/env-paths/git-symlink-checkout-plain-file.md","related":[]}
---

## Symptom

OBSERVED: the audit source says Git with `core.symlinks=false` checks out a link as a plain file holding its target path. No incident or captured failure is recorded.

## Repro

In a disposable Git repository containing a committed symbolic link `link.txt` to `target.txt`, clone it with `git -c core.symlinks=false clone <source> <clone>` and inspect `link.txt`: its bytes are the stored link text. A repository containing a link can be prepared on a system with link support. This standalone reproduction has not been run here.

## Cause

With core.symlinks disabled, Git preserves the link text as a regular file rather than creating a working-tree symbolic link.

## Workaround

Enable Git symlink support and re-check out only when platform capabilities and policy allow it. If interpreting a known link stub, validate the target and containment rather than treating arbitrary file contents as a trusted path.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Sources

- [LilMGenius/paperthin@db1ffb038f](https://github.com/LilMGenius/paperthin/commit/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd)
- [LilMGenius/paperthin: skills/breadth/re0-readme/scripts/audit.mjs](https://github.com/LilMGenius/paperthin/blob/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd/skills/breadth/re0-readme/scripts/audit.mjs#L583-L590)
