---
title: "Recursive mkdir of an existing Windows drive root can fail with EPERM"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "recursive mkdir drive root EPERM"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#recursive-mkdir-windows-drive-root">recursive-mkdir-windows-drive-root</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">EPERM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">recursive mkdir windows drive root</span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57>
- <https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.ts#L240-L269>
- <https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.test.ts#L533-L569>
