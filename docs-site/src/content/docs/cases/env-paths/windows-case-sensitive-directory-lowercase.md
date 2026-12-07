---
title: "Lowercasing Windows paths can merge distinct case-sensitive directories"
description: "OBSERVED: the commit states that lowercasing before containment could allow a case-sensitive sibling such as PROJECT to pass as the project directory. It does not record an exploited access."
fp: {"id":"windows-case-sensitive-directory-lowercase","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-case-sensitive-windows-directory","label":"case sensitive windows directory"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/faf946e8bf27ebe3f673f6e22a1f191772d21495","label":"lidge-jun/opencodex@faf946e8bf"},{"url":"https://github.com/lidge-jun/opencodex/blob/faf946e8bf27ebe3f673f6e22a1f191772d21495/src/adapters/command-code-project-context.ts#L140-L149","label":"lidge-jun/opencodex: src/adapters/command-code-project-context.ts"}],"summary":"OBSERVED: the commit states that lowercasing before containment could allow a case-sensitive sibling such as PROJECT to pass as the project directory. It does not record an exploited access.","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-case-sensitive-directory-lowercase.md","related":[]}
---

## Symptom

OBSERVED: the commit states that lowercasing before containment could allow a case-sensitive sibling such as `PROJECT` to pass as the project directory. It does not record an exploited access.

## Repro

In a disposable NTFS directory, enable per-directory case sensitivity with `fsutil file setCaseSensitiveInfo <directory> enable` where permitted, create distinct children `project` and `PROJECT`, and compare their full names after JavaScript `toLowerCase()`. They collapse to the same string. This standalone sketch has not been run here.

## Cause

Windows supports case-sensitive directories, so folding every Windows path to lowercase can erase a distinction that the filesystem preserves.

## Workaround

Use a case-preserving canonical path and component boundaries when enforcing containment. Treat filesystem identity and concurrent path replacement as separate concerns.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Sources

- [lidge-jun/opencodex@faf946e8bf](https://github.com/lidge-jun/opencodex/commit/faf946e8bf27ebe3f673f6e22a1f191772d21495)
- [lidge-jun/opencodex: src/adapters/command-code-project-context.ts](https://github.com/lidge-jun/opencodex/blob/faf946e8bf27ebe3f673f6e22a1f191772d21495/src/adapters/command-code-project-context.ts#L140-L149)
