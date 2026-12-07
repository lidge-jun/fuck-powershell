---
title: "Redirecting a test home does not redirect the Windows user registry"
description: "A test redirects its home and temporary folders, yet a user-scope PATH update persists in the actual user's registry. Removing the disposable home leaves the PATH entry behind."
fp: {"id":"sandbox-home-does-not-isolate-registry","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-user-registry-not-home-sandboxed","label":"user registry not home sandboxed"}],"fixes":[{"id":"workaround-stub-user-registry-writes","label":"stub user registry writes"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/2d96107a4f32740ef459b4dc4719498b16f17547","label":"LilMGenius/show-me-the-env@2d96107a4f"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/src/platform/own-user.mjs#L1-L6","label":"LilMGenius/show-me-the-env: src/platform/own-user.mjs"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/test/lifecycle.test.mjs#L231-L250","label":"LilMGenius/show-me-the-env: test/lifecycle.test.mjs"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/a19511f457e6edb1ae61ccedf0b6803ea5144b40","label":"LilMGenius/show-me-the-env@a19511f457"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/a19511f457e6edb1ae61ccedf0b6803ea5144b40/src/lifecycle.mjs#L227-L242","label":"LilMGenius/show-me-the-env: src/lifecycle.mjs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys","label":"learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys"}],"summary":"A test redirects its home and temporary folders, yet a user-scope PATH update persists in the actual user's registry. Removing the disposable home leaves the PATH entry behind.","fixAnchor":"workaround","src":"cases/windows/env-paths/sandbox-home-does-not-isolate-registry.md","related":[]}
---

## Symptom

A test redirects its home and temporary folders, yet a user-scope PATH update persists in the actual user's registry. Removing the disposable home leaves the PATH entry behind.

OBSERVED: the source comment for show-me-the-env records that a sandboxed load put its fake home's `.local\bin` first on the real user PATH. An earlier commit reports a test inserted another directory into the real PATH twice and removed it each time. The later regression tests stub the registry writer.

## Repro

On Windows with Node, compare the same registry value before and after redirecting the child process's home. This reads the registry without modifying it:

```js
const { execFileSync } = require('node:child_process');
const os = require('node:os');
const query = env => execFileSync('reg.exe', ['query', 'HKCU\\Environment'], { env, encoding: 'utf8' });
const before = query(process.env);
const fake = { ...process.env, HOME: 'C:\\sandbox-home', USERPROFILE: 'C:\\sandbox-home' };
const after = query(fake);
console.log('same HKCU environment:', before === after);
console.log('process token home:', os.userInfo().homedir);
```

INFERRED: absent concurrent registry changes, the two queries return the same account's environment; changing these variables alone does not select a different registry hive. An actual user-scope write under that fake environment would still target that account.

## Cause

The process environment controls path lookups such as Node's `os.homedir()`, whereas `HKEY_CURRENT_USER` refers to the current user's registry mapping. A guard comparing a redirected home with `os.homedir()` can therefore mistake the fake home for the real one while the registry remains real. This differs from a HOME and USERPROFILE disagreement and from copying the merged process PATH into User PATH.

## Workaround

Inject or mock registry reads and writes in tests, including failure tests, and assert that no real write was attempted. Treat home-variable overrides as path redirection rather than registry isolation. For production safeguards, compare the intended target with independently established user identity and reject foreign-home or temporary-path writes; the cited fix uses `os.userInfo().homedir` and guards before invoking the writer.

## Verification note

The reported PATH changes are from the cited commit and source comment; the shown read-only reproduction is derived from the mechanism and was not run on Windows for this draft. The source tests use a stub, not a live registry write. `both` is the corpus PowerShell-version field, not a claim of testing either shell version.

## Sources

- [LilMGenius/show-me-the-env@2d96107a4f](https://github.com/LilMGenius/show-me-the-env/commit/2d96107a4f32740ef459b4dc4719498b16f17547)
- [LilMGenius/show-me-the-env: src/platform/own-user.mjs](https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/src/platform/own-user.mjs#L1-L6)
- [LilMGenius/show-me-the-env: test/lifecycle.test.mjs](https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/test/lifecycle.test.mjs#L231-L250)
- [LilMGenius/show-me-the-env@a19511f457](https://github.com/LilMGenius/show-me-the-env/commit/a19511f457e6edb1ae61ccedf0b6803ea5144b40)
- [LilMGenius/show-me-the-env: src/lifecycle.mjs](https://github.com/LilMGenius/show-me-the-env/blob/a19511f457e6edb1ae61ccedf0b6803ea5144b40/src/lifecycle.mjs#L227-L242)
- [learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys](https://learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys)
