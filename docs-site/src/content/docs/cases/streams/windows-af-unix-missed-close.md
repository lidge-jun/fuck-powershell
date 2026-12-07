---
title: "A pending Windows Unix socket read can miss a peer close"
description: "OBSERVED: the project's regression test describes \"a hang on goat-test-pen-windows\". Its documentation reports that a pending AFUNIX read may not return after the peer closes or half-closes. The regression test uses a…"
fp: {"id":"windows-af-unix-missed-close","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[{"id":"error-test-timeout","label":"test timeout"}],"mechanisms":[{"id":"mechanism-windows-unix-socket-missed-close","label":"windows unix socket missed close"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/7785d9e70f4382f90db1e28b91bbec0310ff086c","label":"goat-si/goat@7785d9e70f"},{"url":"https://github.com/goat-si/goat/blob/7785d9e70f4382f90db1e28b91bbec0310ff086c/docs/internals/pen.md#L290-L295","label":"goat-si/goat: docs/internals/pen.md"},{"url":"https://github.com/goat-si/goat/blob/7785d9e70f4382f90db1e28b91bbec0310ff086c/apps/pen/internal/cli/service_cli_test.go#L686-L700","label":"goat-si/goat: apps/pen/internal/cli/service_cli_test.go"}],"summary":"OBSERVED: the project's regression test describes \"a hang on goat-test-pen-windows\". Its documentation reports that a pending AFUNIX read may not return after the peer closes or half-closes. The regression test uses a…","fixAnchor":"workaround","src":"cases/windows/streams/windows-af-unix-missed-close.md","related":[{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]},{"id":"aside-sync-resources-outlive-isolate-file","category":"ci-agents","title":"A stale Aside sync timer and socket outlive their test file in a shared Bun isolate","os":["windows"]},{"id":"bun-windows-unref-drain-timer","category":"ci-agents","title":"An unreferenced Bun timer can leave a Windows drain waiting until the CI job times out","os":["windows"]}]}
---

## Symptom

OBSERVED: the project's regression test describes "a hang on goat-test-pen-windows". Its documentation reports that a pending AF_UNIX read may not return after the peer closes or half-closes. The regression test uses a fake to model a peer that misses the half-close; it does not reproduce the underlying socket behavior.

## Repro

On Windows with Go, create a local `net.Listen("unix", path)` listener and connect using `net.Dial("unix", path)`. Start a blocking read on one end before the peer calls `CloseWrite` or closes. Bound the read with a deadline and record whether it returns EOF or reaches the deadline; repeat because the timing and conditions for the reported hang are not established. Close both connections and the listener. This independent sketch is not a guaranteed reproducer.

## Cause

INFERRED from the project's account: a read already pending when the other end closes can fail to report the end of the stream. The underlying Windows or runtime cause is not established, and the report does not establish that starting a fresh read will see the close.

## Workaround

Bound individual reads and preserve partially received messages when retrying. Where the protocol knows shutdown has begun, use an independent overall deadline and report incomplete work when it expires. A retry alone cannot guarantee detection of a missed close; also handle write failures and explicit shutdown.

## Verification note

No Windows reproduction was run for this draft. The cited source reports a Windows hang and models a missed close; the minimal repro and its triggering conditions remain unverified.

## Sources

- [goat-si/goat@7785d9e70f](https://github.com/goat-si/goat/commit/7785d9e70f4382f90db1e28b91bbec0310ff086c)
- [goat-si/goat: docs/internals/pen.md](https://github.com/goat-si/goat/blob/7785d9e70f4382f90db1e28b91bbec0310ff086c/docs/internals/pen.md#L290-L295)
- [goat-si/goat: apps/pen/internal/cli/service_cli_test.go](https://github.com/goat-si/goat/blob/7785d9e70f4382f90db1e28b91bbec0310ff086c/apps/pen/internal/cli/service_cli_test.go#L686-L700)
