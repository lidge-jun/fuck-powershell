---
title: "your CLI prints the right answer and then crashes with 0xC0000409, because process.exit ran while a socket was still closing"
description: "The command works. The output is correct and complete. Then the process dies with an exit code that means \"the runtime detected corruption\":"
fp: {"id":"process-exit-fastfail-0xc0000409","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[{"id":"error-fastfail","label":"fastfail"}],"mechanisms":[{"id":"mechanism-handle-close-race","label":"handle close race"}],"fixes":[{"id":"workaround-exitcode-not-exit","label":"exitcode not exit"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/28","label":"lidge-jun/fuck-powershell#28"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/fdc875930","label":"lidge-jun/ima2-gen@fdc875930"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/35a703b0d","label":"lidge-jun/ima2-gen@35a703b0d"},{"url":"https://github.com/lidge-jun/ima2-gen/commit/d066ab30d","label":"lidge-jun/ima2-gen@d066ab30d"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/778336c959ed478c845c24eec59407096f766453","label":"lidge-ai/ima2-gen@778336c959"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/89ffbc8547e02ebca07c5061b9f093124e51c0a7","label":"lidge-ai/ima2-gen@89ffbc8547"}],"summary":"The command works. The output is correct and complete. Then the process dies with an exit code that means \"the runtime detected corruption\":","fixAnchor":"workaround","src":"cases/windows/exit-codes/process-exit-fastfail-0xc0000409.md","related":[]}
---

## Symptom

The command works. The output is correct and complete. Then the process dies with
an exit code that means "the runtime detected corruption":

```
PS> mytool status
server: healthy
PS> $LASTEXITCODE
-1073740791          # 0xC0000409, STATUS_STACK_BUFFER_OVERRUN
```

Which sends you looking for memory corruption in your own code, where there is
none. CI turns red on a command whose output the same job just asserted was right.

On macOS and Linux the identical code exits 0.

## Repro

Any short-lived Node program that makes an HTTP request and then exits promptly:

```js
const r = await fetch("http://127.0.0.1:8080/api/health");
console.log((await r.json()).status);
process.exit(0);        // <- the crash
```

It is intermittent by nature — it needs the exit to land inside the window while
a handle is closing — so it shows up as a flaky Windows CI job long before anyone
reproduces it on purpose.

## Cause

`process.exit()` tears the runtime down immediately, without waiting for libuv to
finish closing handles. If a handle is in `UV_HANDLE_CLOSING` at that moment,
libuv trips an internal assertion, and Windows reports an aborted runtime as
`0xC0000409` — the fastfail code, whose documented meaning is stack buffer
overrun. The exit code describes the abort mechanism, not your bug.

`fetch` makes this easy to hit because undici keeps connections alive by default:
the socket is still open when your program is logically done, so an immediate exit
lands squarely in the closing window. `AbortSignal.timeout()` adds a second
handle with the same property — the timer outlives the request it was guarding
unless you clear it.

POSIX platforms tear down without the assertion, so the same race produces a clean
exit and nobody notices the code was wrong.

## Workaround

Set the code and let the loop drain:

```js
process.exitCode = 1;   // not process.exit(1)
return;                 // unwind normally; Node exits when handles are done
```

Then remove the handles that keep the loop alive rather than killing the loop:

```js
// close keep-alive sockets on a short-lived client
await fetch(url, { headers: { connection: "close" } });

// clear a timeout guard once the await resolves
const t = setTimeout(() => ctrl.abort(), 600);
try { await fetch(url, { signal: ctrl.signal }); } finally { clearTimeout(t); }
```

If you have a deep call stack and need to bail out, throw a sentinel and catch it
at the top level rather than calling `exit` from the middle.

The one case that still needs `process.exit()` is a deliberately stuck process,
and there the right shape is a bounded `unref`'d timer that fires only after the
graceful path has had its chance.

---

The corpus's other exit-code cases are about a status being lost, faked, or
misread. This one is about the exit itself being unsafe: the call you use to
report success is what makes the process report corruption.

## Sources

- [lidge-jun/fuck-powershell#28](https://github.com/lidge-jun/fuck-powershell/issues/28)
- [lidge-jun/ima2-gen@fdc875930](https://github.com/lidge-jun/ima2-gen/commit/fdc875930)
- [lidge-jun/ima2-gen@35a703b0d](https://github.com/lidge-jun/ima2-gen/commit/35a703b0d)
- [lidge-jun/ima2-gen@d066ab30d](https://github.com/lidge-jun/ima2-gen/commit/d066ab30d)
- [lidge-ai/ima2-gen@778336c959](https://github.com/lidge-ai/ima2-gen/commit/778336c959ed478c845c24eec59407096f766453)
- [lidge-ai/ima2-gen@89ffbc8547](https://github.com/lidge-ai/ima2-gen/commit/89ffbc8547e02ebca07c5061b9f093124e51c0a7)
