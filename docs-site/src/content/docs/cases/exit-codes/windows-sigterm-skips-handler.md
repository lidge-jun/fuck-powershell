---
title: "Node SIGTERM can terminate a Windows child before its shutdown handler runs"
description: "A supervisor sends SIGTERM expecting the child's handler to perform cleanup, but the child exits before it runs. OBSERVED: OpenCodex commit bf4eb120 says its Windows test failed deterministically on shard 4/9 because a…"
fp: {"id":"windows-sigterm-skips-handler","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-windows-forced-signal-termination","label":"windows forced signal termination"}],"fixes":[{"id":"workaround-explicit-graceful-shutdown","label":"explicit graceful shutdown"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/bf4eb12096724b8d1d8268c26ddf8f58215eab07","label":"lidge-jun/opencodex@bf4eb12096"},{"url":"https://github.com/lidge-jun/opencodex/blob/bf4eb12096724b8d1d8268c26ddf8f58215eab07/tests/server/restart-replacement-not-ready.test.ts#L49-L56","label":"lidge-jun/opencodex: tests/server/restart-replacement-not-ready.test.ts"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/362b9ba5e7a084de9897f8548f7bf6bf541e7a3d","label":"lidge-ai/ima2-gen@362b9ba5e7"},{"url":"https://github.com/lidge-ai/ima2-gen/blob/362b9ba5e7a084de9897f8548f7bf6bf541e7a3d/tests/health.test.js#L99-L112","label":"lidge-ai/ima2-gen: tests/health.test.js"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5","label":"lidge-ai/ima2-gen@ec74c67fd7"},{"url":"https://github.com/lidge-ai/ima2-gen/blob/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5/routes/admin.ts#L23-L26","label":"lidge-ai/ima2-gen: routes/admin.ts"},{"url":"https://github.com/lidge-ai/ima2-gen/blob/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5/bin/lib/platform.ts#L97-L140","label":"lidge-ai/ima2-gen: bin/lib/platform.ts"},{"url":"https://nodejs.org/api/child_process.html#subprocesskillsignal","label":"nodejs.org/api/child_process.html#subprocesskillsignal"},{"url":"https://nodejs.org/api/process.html#signal-events","label":"nodejs.org/api/process.html#signal-events"},{"url":"https://github.com/lidge-jun/opencodex/commit/772fc666f980a182ee116014a44b3b0c02af8170","label":"lidge-jun/opencodex@772fc666f9"}],"summary":"A supervisor sends SIGTERM expecting the child's handler to perform cleanup, but the child exits before it runs. OBSERVED: OpenCodex commit bf4eb120 says its Windows test failed deterministically on shard 4/9 because a…","fixAnchor":"workaround","src":"cases/windows/exit-codes/windows-sigterm-skips-handler.md","related":[]}
---

## Symptom

A supervisor sends SIGTERM expecting the child's handler to perform cleanup, but the child exits before it runs. OBSERVED: OpenCodex commit bf4eb120 says its Windows test failed deterministically on shard 4/9 because a replacement that ignored SIGTERM exited on the first signal instead of surviving to SIGKILL escalation. The changed assertion expects SIGTERM on Windows and SIGKILL on POSIX. The ima2-gen commit ec74c67 reports its self-SIGTERM caused teardown to never run; commit 362b9ba skips the external-kill cleanup test on Windows and documents the same handler limitation.

## Repro

The following is a mechanism-based sketch, not the repository test. Save as `signal-demo.cjs` and run `node signal-demo.cjs` on Windows and on a POSIX system:

```js
const { fork } = require('node:child_process');
if (process.argv[2] === 'child') {
  process.on('SIGTERM', () => console.log('handler ran'));
  process.send('ready');
  setInterval(() => {}, 1000);
} else {
  const child = fork(__filename, ['child']);
  child.on('message', () => child.kill('SIGTERM'));
  const deadline = setTimeout(() => child.kill('SIGKILL'), 1500);
  child.on('exit', (code, signal) => { clearTimeout(deadline); console.log({code, signal}); });
}
```

On POSIX the handler can run and the later SIGKILL ends the child. On Windows the first kill forcibly ends it; the handler cannot be relied on to run.

## Cause

Node documents that on Windows the supported kill signals terminate the target forcefully. INFERRED: a protocol that requires asynchronous cleanup cannot use this operation as its graceful request. Console Ctrl+C follows a different path.

## Workaround

For an internal stop, call a shared shutdown coordinator directly, as ima2-gen does. For an external child, send an application-level shutdown request, such as an IPC message, and wait for the child to acknowledge cleanup and exit. Apply a bounded deadline and force termination only if graceful shutdown fails. Test the resulting process exit separately from cleanup completion.

## Sources

- [lidge-jun/opencodex@bf4eb12096](https://github.com/lidge-jun/opencodex/commit/bf4eb12096724b8d1d8268c26ddf8f58215eab07)
- [lidge-jun/opencodex: tests/server/restart-replacement-not-ready.test.ts](https://github.com/lidge-jun/opencodex/blob/bf4eb12096724b8d1d8268c26ddf8f58215eab07/tests/server/restart-replacement-not-ready.test.ts#L49-L56)
- [lidge-ai/ima2-gen@362b9ba5e7](https://github.com/lidge-ai/ima2-gen/commit/362b9ba5e7a084de9897f8548f7bf6bf541e7a3d)
- [lidge-ai/ima2-gen: tests/health.test.js](https://github.com/lidge-ai/ima2-gen/blob/362b9ba5e7a084de9897f8548f7bf6bf541e7a3d/tests/health.test.js#L99-L112)
- [lidge-ai/ima2-gen@ec74c67fd7](https://github.com/lidge-ai/ima2-gen/commit/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5)
- [lidge-ai/ima2-gen: routes/admin.ts](https://github.com/lidge-ai/ima2-gen/blob/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5/routes/admin.ts#L23-L26)
- [lidge-ai/ima2-gen: bin/lib/platform.ts](https://github.com/lidge-ai/ima2-gen/blob/ec74c67fd7fb9556c31db5ecbd9a5fdd0b6691d5/bin/lib/platform.ts#L97-L140)
- [nodejs.org/api/child_process.html#subprocesskillsignal](https://nodejs.org/api/child_process.html#subprocesskillsignal)
- [nodejs.org/api/process.html#signal-events](https://nodejs.org/api/process.html#signal-events)
- [lidge-jun/opencodex@772fc666f9](https://github.com/lidge-jun/opencodex/commit/772fc666f980a182ee116014a44b3b0c02af8170)
