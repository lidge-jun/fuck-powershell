---
title: "Recursive mkdir of an existing Windows drive root can fail with EPERM"
description: "OBSERVED: the GOAT fix says cloning into a new folder directly under a drive root no longer fails, and its code comment states that recursive mkdir of a Windows drive root fails with EPERM. Its added test substitutes a…"
fp: {"id":"recursive-mkdir-drive-root-eperm","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-recursive-mkdir-windows-drive-root","label":"recursive mkdir windows drive root"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57","label":"goat-si/goat@d5e6f69810"},{"url":"https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.ts#L240-L269","label":"goat-si/goat: apps/server/src/sourceControl/SourceControlRepositoryService.ts"},{"url":"https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.test.ts#L533-L569","label":"goat-si/goat: apps/server/src/sourceControl/SourceControlRepositoryService.test.ts"}],"summary":"OBSERVED: the GOAT fix says cloning into a new folder directly under a drive root no longer fails, and its code comment states that recursive mkdir of a Windows drive root fails with EPERM. Its added test substitutes a…","fixAnchor":"workaround","src":"cases/windows/env-paths/recursive-mkdir-drive-root-eperm.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@d5e6f69810](https://github.com/goat-si/goat/commit/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57)
- [goat-si/goat: apps/server/src/sourceControl/SourceControlRepositoryService.ts](https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.ts#L240-L269)
- [goat-si/goat: apps/server/src/sourceControl/SourceControlRepositoryService.test.ts](https://github.com/goat-si/goat/blob/d5e6f69810c08dd2e741a0fc7d8e33e535b73c57/apps/server/src/sourceControl/SourceControlRepositoryService.test.ts#L533-L569)
