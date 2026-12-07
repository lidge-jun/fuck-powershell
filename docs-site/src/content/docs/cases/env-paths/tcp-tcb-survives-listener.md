---
title: "the port is still busy after your server exited, because Windows keeps TCP state the dead socket left behind and SO_REUSEADDR does not clear it"
description: "Your server exits cleanly and the next start cannot bind:"
fp: {"id":"tcp-tcb-survives-listener","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-eaddrinuse","label":"eaddrinuse"}],"mechanisms":[{"id":"mechanism-tcb-retention","label":"tcb retention"}],"fixes":[{"id":"workaround-delete-tcb-entry","label":"delete tcb entry"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/37","label":"lidge-jun/fuck-powershell#37"},{"url":"https://github.com/goat-si/goat/commit/6df50a6d0f504535a9e3a93e7a956b9e58f7b394","label":"goat-si/goat@6df50a6d0f"},{"url":"https://github.com/goat-si/goat/blob/6df50a6d0f504535a9e3a93e7a956b9e58f7b394/crates/goat2-host/src/server.rs#L221-L249","label":"goat-si/goat: crates/goat2-host/src/server.rs"}],"summary":"Your server exits cleanly and the next start cannot bind:","fixAnchor":"workaround","src":"cases/windows/env-paths/tcp-tcb-survives-listener.md","related":[{"id":"bun-windows-child-inherits-listener","category":"env-paths","title":"A Bun child keeps a Windows listener alive after the parent stops","os":["windows"]}]}
---

## Symptom

Your server exits cleanly and the next start cannot bind:

```
Error: listen EADDRINUSE: address already in use 127.0.0.1:8080
```

No process holds the port. `tasklist` shows nothing, you killed the tree, the
handles are closed. Waiting a minute or two fixes it, which is the tell — and so
is the fact that a restart loop in CI fails while a human retrying by hand
succeeds.

You reach for `SO_REUSEADDR`, because that is what fixes this on Linux. Your
runtime will not let you — and that refusal is deliberate.

## Repro

Stop a server that had a live client connection, then immediately look at what is
left:

```
C:\> netstat -ano -p tcp | findstr :8080
  TCP    127.0.0.1:8080     127.0.0.1:52144    TIME_WAIT       0
```

PID `0`: no process owns it. The row is kernel-side connection state, and a new
bind on the same local endpoint is refused while it exists.

## Cause

A closed socket does not immediately free its endpoint. The kernel keeps a
Transmission Control Block for it — `TIME_WAIT` after an active close, plus other
lingering states — so late packets from the old connection cannot reach a new
one. That much is standard TCP and happens everywhere.

What differs is the escape hatch, and the difference is worse than "it does not
work". Windows `SO_REUSEADDR` DOES let you bind over a `TIME_WAIT` — and it also
lets you bind over a port another process is actively listening on, hijacking it.
The two behaviors are the same option. That is why runtimes refuse to set it for
you: libuv's Windows implementation says so directly in its bind path, because
enabling it to solve your restart problem would let any process steal any
listener.

The adjacent option is not a workaround either. `SO_EXCLUSIVEADDRUSE` exists to
prevent that hijacking, and it makes the `TIME_WAIT` case strictly worse: a bind
fails even for endpoints only lingering state occupies.

So the honest summary is that Windows gives you a choice between a security hole
and your current problem, and your runtime already chose for you.

GOAT's Windows host code explicitly guards
against overlapping binds by setting `SO_EXCLUSIVEADDRUSE` on its loopback socket
before binding. It first probes the IPv4 wildcard and closes that probe; the probe
and final bind are separate operations and can race. This is a design response to
the Winsock behavior described in the source, not a recorded Windows reproduction
of a hijack. Its cited two-server incident occurred on macOS, not Windows. Exclusive
binding protects the endpoint while held, with the retained-TCP-state tradeoff
already described in this case.

## Workaround

Delete the leftover state explicitly. Win32 exposes it through `SetTcpEntry` with
the row's state set to `MIB_TCP_STATE_DELETE_TCB` (12), which tears down the TCB
for a specific four-tuple:

```go
// iphlpapi.dll SetTcpEntry, MIB_TCPROW{State: 12, LocalAddr, LocalPort, RemoteAddr, RemotePort}
row := mibTCPRow{State: 12, LocalAddr: local, LocalPort: lp, RemoteAddr: remote, RemotePort: rp}
setTCPEntryProc.Call(uintptr(unsafe.Pointer(&row)))
```

Two limits worth knowing before you build on it. It needs administrator rights,
and the structure is IPv4-only — there is no IPv6 equivalent that safely
represents the row, so a dual-stack listener can only ever have half its leftovers
cleared this way.

Because of those limits, the durable answer is usually to stop needing the exact
port on the next start: bind port 0 and publish the assigned port, or use a small
candidate range with fallback. That turns a hard failure into a startup detail.

`SO_LINGER` with a zero timeout avoids creating the state in the first place, by
sending an RST instead of a clean close — but it is a decision the CLOSING side
makes before closing, not something you can apply to a port already stuck, and it
discards unsent data.

If you enumerate rows to find what to delete, read them structurally rather than
by scraping `netstat` output — that text is localized, and matching English state
words is its own trap.

---

`unlink-while-open-ebusy` is the file-handle version of "the resource outlives
the process". This is the socket version, and it is worse in one specific way:
there is no handle to close and no process to kill, so every technique that fixes
the file case does nothing here.

## Sources

- [lidge-jun/fuck-powershell#37](https://github.com/lidge-jun/fuck-powershell/issues/37)
- [goat-si/goat@6df50a6d0f](https://github.com/goat-si/goat/commit/6df50a6d0f504535a9e3a93e7a956b9e58f7b394)
- [goat-si/goat: crates/goat2-host/src/server.rs](https://github.com/goat-si/goat/blob/6df50a6d0f504535a9e3a93e7a956b9e58f7b394/crates/goat2-host/src/server.rs#L221-L249)
