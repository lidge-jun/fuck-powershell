---
title: "ELECTRON_RUN_AS_NODE inherited from an Electron backend makes Electron apps started below it run as Node and exit without a window"
description: "An Electron app started from an agent's shell tool, or from anything else running under an Electron app's Node-mode backend, never opens if its runAsNode fuse is on (the default). Started bare it exits 0 at once with no…"
fp: {"id":"electron-run-as-node-leaks-into-electron-apps","category":"env-paths","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos 27.0 arm64 · first-party probe 2026-12-07","macos 27 arm64 · pingdotgg/t3code#26966","linux version-unrecorded · pingdotgg/t3code#16456"],"failure":"misleading-error","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"},{"id":"runtime-electron","label":"electron"}],"invokes":[],"failsAs":[{"id":"error-electron-node-bad-option","label":"electron node bad option"}],"mechanisms":[{"id":"mechanism-electron-run-as-node-inherited","label":"electron run as node inherited"}],"fixes":[{"id":"workaround-unset-electron-run-as-node","label":"unset electron run as node"}],"unsafe":[],"refs":[{"url":"https://github.com/pingdotgg/t3code/issues/26966","label":"pingdotgg/t3code#26966"},{"url":"https://github.com/pingdotgg/t3code/issues/16456","label":"pingdotgg/t3code#16456"},{"url":"https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/desktop/README.md#L62","label":"goat-si/goat: apps/desktop/README.md"},{"url":"https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/main.ts#L9","label":"goat-si/goat: apps/forge-helper/src/main.ts"},{"url":"https://www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node","label":"www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/docs/tutorial/fuses.md#L26-L36","label":"electron/electron: docs/tutorial/fuses.md"},{"url":"https://www.electronjs.org/blog/statement-run-as-node-cves","label":"www.electronjs.org/blog/statement-run-as-node-cves"}],"summary":"An Electron app started from an agent's shell tool, or from anything else running under an Electron app's Node-mode backend, never opens if its runAsNode fuse is on (the default). Started bare it exits 0 at once with no…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/electron-run-as-node-leaks-into-electron-apps.md","related":[]}
---

## Symptom

An Electron app started from an agent's shell tool, or from anything else running under an
Electron app's Node-mode backend, never opens if its `runAsNode` fuse is on (the default).
Started bare it exits 0 at once with no output; started with an app or Chromium flag it dies with
Node's error:

```
<app binary>: bad option: --remote-debugging-port=9222      (exit 9)
```

OBSERVED in T3 Code (Nightly) on macOS 27 (pingdotgg/t3code#26966): a Claude agent's Bash tool
printed `ELECTRON_RUN_AS_NODE=1`, and `/Applications/Slack.app/Contents/MacOS/Slack
--remote-debugging-port=9222` started from that shell ran as plain Node and exited, so agents
that drive desktop apps over CDP could not start them. pingdotgg/t3code#16456 shows the same
variable in provider sessions of the Linux AppImage build. GOAT 2's desktop README carries the
first-party version: launching the app from a GOAT thread needs `env -u ELECTRON_RUN_AS_NODE`,
because GOAT exports the variable to its threads.

## Repro

First-party probe, macOS 27.0 arm64, VS Code Insiders (Electron 42.7.1). Check the fuse first,
without executing the app. Run the probe only if this prints `on in every slice` (a universal
binary carries one fuse wire per architecture): with the fuse off the binary
ignores the variable, and every line below launches the GUI app instead.

```sh
python3 - "/Applications/Visual Studio Code - Insiders.app" <<'EOF'   # reads the fuse wire; executes nothing
import sys
d = open(sys.argv[1] + "/Contents/Frameworks/Electron Framework.framework/Electron Framework", "rb").read()
S = b"dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX"   # the sentinel @electron/fuses looks for; one per architecture slice
states, i = [], d.find(S)
while i >= 0:
    v, n = d[i + 32], d[i + 33]                  # wire version, wire length, then one byte per fuse
    w = d[i + 34 : i + 34 + n]
    states.append(chr(w[0]) if v == 1 and n > 0 and len(w) == n else "?")
    i = d.find(S, i + 1)
ok = states and all(s == "1" for s in states)
print("runAsNode fuse:", "on in every slice" if ok else "NOT on in every slice " + repr(states) + "; do not run the probe")
EOF
```

With the fuse on, every line runs the binary in Node mode, so no window opens:

```sh
B="/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders"
ELECTRON_RUN_AS_NODE=1 "$B" </dev/null; echo "exit=$?"
#   exit=0, no window, no output: Node read an empty script from stdin
ELECTRON_RUN_AS_NODE=1 "$B" --remote-debugging-port=9222 </dev/null; echo "exit=$?"
#   <app binary>: bad option: --remote-debugging-port=9222, exit=9
ELECTRON_RUN_AS_NODE=1 "$B" -e 'console.log(process.versions.electron, String(process.type))'
#   42.7.1 undefined: Electron's runtime, but no browser process
```

Check a shell for the leak without printing its environment:

```sh
if [ -n "${ELECTRON_RUN_AS_NODE+x}" ]; then echo set; else echo unset; fi
```

## Cause

`ELECTRON_RUN_AS_NODE` is an ordinary environment variable that every Electron binary reads at
startup: "Starts the process as a normal Node.js process." Desktop apps that run a backend on
their own binary set it on that child (T3 Code's `DesktopBackendConfiguration`, GOAT's
backend). Unless that child deletes it again, it is inherited by everything spawned below it:
provider sessions, agent shell tools, terminals that do not scrub it. The next Electron app
launched from there starts in Node mode. With no arguments Node reads a script from stdin and
exits 0; with app or Chromium flags Node rejects them as bad options.

Apps built with the `runAsNode` fuse off ignore the variable and start normally; on the probe Mac
the Claude, Grok Bot and Obsidian apps had it off and the other 11 Electron apps had it on. So the
failure looks app-specific, and a launch that works for one app proves nothing for the next.

## Workaround

- In a backend that needs Node mode, delete `ELECTRON_RUN_AS_NODE` from its own environment at
  startup, before it spawns sessions, shells or tools (GOAT 2's forge helper does this at
  `main.ts:9`), and set it explicitly only on the children that must run as Node
  (`electron-execpath-child-launches-gui-app`).
- From an affected shell: `env -u ELECTRON_RUN_AS_NODE <app> ...`, or `unset ELECTRON_RUN_AS_NODE`
  first (the workaround in t3code#26966 and GOAT 2's README).
- When shipping an Electron app that never needs Node mode, turn the `runAsNode` fuse off. Electron
  recommends it as a security mitigation, and it makes the app immune to this leak. Its own
  `child_process.fork()` then throws, so move such children to `utilityProcess`.

## Sources

- [pingdotgg/t3code#26966](https://github.com/pingdotgg/t3code/issues/26966)
- [pingdotgg/t3code#16456](https://github.com/pingdotgg/t3code/issues/16456)
- [goat-si/goat: apps/desktop/README.md](https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/desktop/README.md#L62)
- [goat-si/goat: apps/forge-helper/src/main.ts](https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/main.ts#L9)
- [www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node](https://www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node)
- [electron/electron: docs/tutorial/fuses.md](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/docs/tutorial/fuses.md#L26-L36)
- [www.electronjs.org/blog/statement-run-as-node-cves](https://www.electronjs.org/blog/statement-run-as-node-cves)
