---
title: "node-pty name does not set TERM for a Windows ConPTY child"
description: "OBSERVED: GOAT's adapter comment says the Windows ConPTY path leaves the environment untouched and children inherit \"a missing or 16-color TERM\" unless explicitly set. Its adapter test uses a mocked node-pty spawn, so…"
fp: {"id":"node-pty-conpty-term-not-set","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["interactive","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-node-pty-conpty-name-does-not-set-term","label":"node pty conpty name does not set term"}],"fixes":[{"id":"workaround-explicit-child-term","label":"explicit child term"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/c14bcca1035895edca5ebd8d65faea5fe788a825","label":"goat-si/goat@c14bcca103"},{"url":"https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.ts#L141-L158","label":"goat-si/goat: apps/server/src/terminal/NodePtyAdapter.ts"},{"url":"https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L13-L29","label":"goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts"},{"url":"https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L34-L86","label":"goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts"}],"summary":"OBSERVED: GOAT's adapter comment says the Windows ConPTY path leaves the environment untouched and children inherit \"a missing or 16-color TERM\" unless explicitly set. Its adapter test uses a mocked node-pty spawn, so…","fixAnchor":"workaround","src":"cases/windows/env-paths/node-pty-conpty-term-not-set.md","related":[]}
---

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

## Sources

- [goat-si/goat@c14bcca103](https://github.com/goat-si/goat/commit/c14bcca1035895edca5ebd8d65faea5fe788a825)
- [goat-si/goat: apps/server/src/terminal/NodePtyAdapter.ts](https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.ts#L141-L158)
- [goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts](https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L13-L29)
- [goat-si/goat: apps/server/src/terminal/NodePtyAdapter.test.ts](https://github.com/goat-si/goat/blob/c14bcca1035895edca5ebd8d65faea5fe788a825/apps/server/src/terminal/NodePtyAdapter.test.ts#L34-L86)
