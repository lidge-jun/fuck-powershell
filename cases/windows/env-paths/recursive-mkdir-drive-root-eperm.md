---
id: recursive-mkdir-drive-root-eperm
title: "Recursive mkdir of an existing Windows drive root can fail with EPERM"
category: env-paths
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57
  - https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.ts#L240-L269
  - https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.test.ts#L533-L569
ontology:
  affects: [env-windows, runtime-node]
  invokes: [command-node]
  manifests_as: [error-eperm]
  caused_by: [mechanism-recursive-mkdir-windows-drive-root]
---

# Recursive mkdir of an existing Windows drive root can fail with EPERM

## Symptom

OBSERVED: the GOAT fix says cloning into a new folder directly under a drive root no longer fails, and its code comment states that recursive mkdir of a Windows drive root fails with `EPERM`. Its added test substitutes a mock filesystem and checks that the root is not passed to `makeDirectory`; it is not a Windows reproduction of the error.

## Repro

On Windows with Node, run this from a local drive. The argument is the root of the current working directory, not a new directory to create:

```js
const fs = require('node:fs');
const path = require('node:path');
const root = path.parse(process.cwd()).root;
console.log({ root });
try { fs.mkdirSync(root, { recursive: true }); console.log('succeeded'); }
catch (error) { console.log(error.code, error.message); }
```

The historical report predicts `EPERM`; test on the Node and Windows versions of interest. For comparison, try an existing ordinary temporary directory with `recursive: true`. Do not run the drive-root probe against a network share and assume the same result.

## Cause

INFERRED: the root is a special case for the Windows recursive directory-creation path, so assuming that recursive mkdir accepts every existing directory is unsafe. The cited patch identifies the condition and error but does not establish the lower-level Windows call or explain why it returns that error.

## Workaround

GOAT checks whether the destination parent already exists and calls recursive mkdir only when it does not. Handle probe and creation errors explicitly and account for changes between the existence check and use; an existence check alone does not guarantee the path is a directory or remain stable.

## Verification note

No Windows reproduction was run in this round. The source comment reports the error and the new test uses a mock; the standalone Node sketch and version-dependent behavior remain to be checked.
