---
title: "Redirecting a test home does not redirect the Windows user registry"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "sandbox home does not isolate registry"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#user-registry-not-home-sandboxed">user-registry-not-home-sandboxed</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">user registry not home sandboxed</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">stub user registry writes</span></span></div></div>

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

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/2d96107a4f32740ef459b4dc4719498b16f17547>
- <https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/src/platform/own-user.mjs#L1-L6>
- <https://github.com/LilMGenius/show-me-the-env/blob/2d96107a4f32740ef459b4dc4719498b16f17547/test/lifecycle.test.mjs#L231-L250>
- <https://github.com/LilMGenius/show-me-the-env/commit/a19511f457e6edb1ae61ccedf0b6803ea5144b40>
- <https://github.com/LilMGenius/show-me-the-env/blob/a19511f457e6edb1ae61ccedf0b6803ea5144b40/src/lifecycle.mjs#L227-L242>
- <https://learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys>
