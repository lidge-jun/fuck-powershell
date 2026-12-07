---
title: "node-pty name does not set TERM for a Windows ConPTY child"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "node pty conpty term not set"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">interactive</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#node-pty-conpty-name-does-not-set-term">node-pty-conpty-name-does-not-set-term</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">node pty conpty name does not set term</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">explicit child term</span></span></div></div>

## Symptom

OBSERVED: GOAT's adapter comment says the Windows ConPTY path leaves the environment untouched and children inherit "a missing or 16-color TERM" unless explicitly set. Its adapter test uses a mocked node-pty spawn, so it demonstrates the supplied options, not a native Windows run. Programs that select colors from TERM can consequently choose fewer colors; the appearance is inferred rather than measured in the cited change.

## Repro

INFERRED standalone probe: on Windows with Node and `node-pty@1.1.0` installed in a temporary directory, save and run this script with `node probe.js`. It removes TERM from the child environment without removing other variables needed by Windows. The child prints the value it received; compare the second spawn with the first.

```js
const pty = require('node-pty');
const env = { ...process.env };
for (const key of Object.keys(env)) if (key.toUpperCase() === 'TERM') delete env[key];
function run(childEnv, label, next) {
  const p = pty.spawn(process.execPath, ['-e', 'console.log("TERM=" + String(process.env.TERM))'], {
    name: 'xterm-256color', cols: 80, rows: 24, cwd: process.cwd(), env: childEnv
  });
  p.onData(data => process.stdout.write(label + ': ' + data));
  p.onExit(next);
}
run(env, 'name only', () => run({ ...env, TERM: 'xterm-256color' }, 'explicit', () => {}));
```

The expected contrast is `undefined` versus `xterm-256color`; this probe is not independently verified here.

## Cause

The cited source states node-pty assigns `name` to TERM on its Unix path, while its ConPTY path does not alter the supplied environment. Setting the terminal name alone therefore does not establish the child's environment on Windows. This is a library backend distinction, not a claim that every Windows terminal behaves this way.

## Workaround

When the terminal actually supports the advertised capabilities, pass an explicit TERM in the child environment. GOAT sets `xterm-256color` only if TERM is absent, preserving a caller-provided value. Choose a value consistent with the terminal's capabilities; preserve other required environment variables.

## Verification note

No Windows reproduction was run this round. The cited test mocks node-pty and does not establish the standalone probe's result or a Windows PowerShell version.

## Refs

- <https://github.com/goat-si/goat/commit/c14bcca1035895edca5ebd8d65faea5fe788a825>
- <https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.ts#L141-L158>
- <https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L13-L29>
- <https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L34-L86>
