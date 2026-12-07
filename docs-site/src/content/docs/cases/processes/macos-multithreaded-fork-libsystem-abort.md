---
title: "A fork from a multithreaded macOS host can kill a child before exec"
description: "OBSERVED in the project: agents died during initialization under parallel load on macOS, with a child killed before exec. The macOS version was not recorded. The nine additional spawn sites in the audit had no observed…"
fp: {"id":"macos-multithreaded-fork-libsystem-abort","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@a3761402c1"],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-child-harness-failure","label":"child harness failure"}],"mechanisms":[{"id":"mechanism-macos-fork-libsystem-init","label":"macos fork libsystem init"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/a3761402c1dc42f19d199ebe7cff3dec26545191","label":"goat-si/goat@a3761402c1"},{"url":"https://github.com/goat-si/goat/blob/a3761402c1dc42f19d199ebe7cff3dec26545191/docs/backlog/P1.md#L37-L46","label":"goat-si/goat: docs/backlog/P1.md"}],"summary":"OBSERVED in the project: agents died during initialization under parallel load on macOS, with a child killed before exec. The macOS version was not recorded. The nine additional spawn sites in the audit had no observed…","fixAnchor":"workaround","src":"cases/macos/processes/macos-multithreaded-fork-libsystem-abort.md","related":[{"id":"systemd-service-stop-kills-detached-child","category":"services","title":"A detached child dies when its systemd service stops","os":["linux"]},{"id":"child-env-missing-systemroot","category":"env-paths","title":"a minimal Windows child environment can prevent a Bun producer from starting","os":["windows"]}]}
---

## Symptom

OBSERVED in the project: agents died during initialization under parallel load on macOS, with a child killed before exec. The macOS version was not recorded. The nine additional spawn sites in the audit had no observed failure.

## Repro

Not run here. Exercise many concurrent agent starts from a multithreaded Rust host using a `Command::pre_exec` hook while other threads perform user or name lookups; the recorded failure was timing dependent.

## Cause

INFERRED by the audit: it attributes the failure to Rust's `pre_exec` forcing fork plus exec while another thread is in a libSystem once-initializer; the forked child aborts in `_notify_fork_child`. This causal explanation is reported by the project rather than independently traced here.

## Workaround

Remove the pre-exec hook where the required operation can safely be moved to the parent, allowing the runtime to use `posix_spawn`. The project lowers priority after spawn; this introduces a window when the child runs at the original priority. Not all hooks, such as session or controlling-terminal setup, have equivalent parent-side replacements.

## Sources

- [goat-si/goat@a3761402c1](https://github.com/goat-si/goat/commit/a3761402c1dc42f19d199ebe7cff3dec26545191)
- [goat-si/goat: docs/backlog/P1.md](https://github.com/goat-si/goat/blob/a3761402c1dc42f19d199ebe7cff3dec26545191/docs/backlog/P1.md#L37-L46)
