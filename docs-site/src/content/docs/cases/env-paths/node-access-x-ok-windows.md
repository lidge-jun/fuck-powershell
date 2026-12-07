---
title: "Node X OK does not test a POSIX execute bit on Windows"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "node access x ok windows"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#node-access-x-ok-windows">node-access-x-ok-windows</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">node access x ok windows</span></div></div>

## Symptom

OBSERVED: the commit says the Windows CI fixture expected a 0644 file to be non-executable, but `accessSync(path, X_OK)` succeeds because Windows does not have the POSIX execute bit; the test is skipped on Windows.

## Repro

Run this in Node; it works in a new temporary folder:

```js
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpx-xok-'));
const file = path.join(dir, 'probe.txt');
fs.writeFileSync(file, 'x', { mode: 0o644, flag: 'wx' });
try { fs.accessSync(file, fs.constants.X_OK); console.log('X_OK passed'); }
catch (e) { console.log('X_OK failed:', e.code); }
fs.rmSync(dir, { recursive: true });
```

 Compare the result on Windows and a POSIX system where the mode is applied. This standalone sketch is inferred and has not been run here.

## Cause

Windows Node access checks do not implement the POSIX execute mode bit, so passing X_OK is not proof that the file can be launched as a program.

## Workaround

Use platform-appropriate executable discovery and handle process-launch failures. Do not use a POSIX mode bit as a Windows executability test.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/88c4f1561a9a97856d132439000632ded869715b>
- <https://github.com/lidge-jun/opencodex/blob/88c4f1561a9a97856d132439000632ded869715b/tests/claude-shell-hook.test.ts#L86-L98>
