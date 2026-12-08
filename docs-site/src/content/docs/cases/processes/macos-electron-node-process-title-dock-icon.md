---
title: "On macOS, setting process.title in a Node-mode child of an Electron app's main binary registers it as a Foreground app with its own Dock tile"
description: "A helper that an Electron app runs as Node (ELECTRONRUNASNODE=1 on the app's main binary) works correctly, yet adds a generic black \"exec\" tile to the Dock for as long as it lives. Nothing fails and nothing is logged;…"
fp: {"id":"macos-electron-node-process-title-dock-icon","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 arm64 · first-party probe 2026-12-07","macos 27.2 arm64 · https://github.com/deepseek-ai/deepseek-harness/discussions/12396"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-libuv-process-title-launchservices","label":"libuv process title launchservices"}],"fixes":[{"id":"workaround-electron-helper-or-utility-process","label":"electron helper or utility process"}],"unsafe":[],"refs":[{"url":"https://github.com/deepseek-ai/deepseek-harness/discussions/12396","label":"github.com/deepseek-ai/deepseek-harness/discussions/12396"},{"url":"https://github.com/libuv/libuv/blob/fea3610e5d8c30aa927adc1b935281de6b961117/src/unix/darwin-proctitle.c#L185-L240","label":"libuv/libuv: src/unix/darwin-proctitle.c"},{"url":"https://github.com/libuv/libuv/pull/5370","label":"libuv/libuv#5370"},{"url":"https://nodejs.org/api/process.html#processtitle","label":"nodejs.org/api/process.html#processtitle"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/lib/node/init.ts#L24-L40","label":"electron/electron: lib/node/init.ts"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/shell/renderer/resources/mac/Info.plist#L11-L12","label":"electron/electron: shell/renderer/resources/mac/Info.plist"},{"url":"https://www.electronjs.org/docs/latest/api/utility-process","label":"www.electronjs.org/docs/latest/api/utility-process"}],"summary":"A helper that an Electron app runs as Node (ELECTRONRUNASNODE=1 on the app's main binary) works correctly, yet adds a generic black \"exec\" tile to the Dock for as long as it lives. Nothing fails and nothing is logged;…","fixAnchor":"workaround","src":"cases/macos/processes/macos-electron-node-process-title-dock-icon.md","related":[]}
---

## Symptom

A helper that an Electron app runs as Node (`ELECTRON_RUN_AS_NODE=1` on the app's main binary)
works correctly, yet adds a generic black "exec" tile to the Dock for as long as it lives. Nothing
fails and nothing is logged; people read the row of blank icons as malware.

OBSERVED in DeepSeek Harness Desktop on macOS 27.2 (deepseek-harness discussion #12396): one tile
per live session. Each was a `chrome-devtools-mcp` server spawned with `command: process.execPath`
and `ELECTRON_RUN_AS_NODE=1`; that package sets `process.title = 'chrome-devtools-mcp'` in its
bin. `lsappinfo list` showed each child as its own app instance, `type="Foreground"`,
`flavor=[ NULL ]`, with the app's bundle ID. The Node-mode host process itself had no entry.

## Repro

First-party probe, macOS 27.0 arm64, VS Code Insiders (Electron 42.7.1, libuv 1.52.1) and Node
v26.14.0 (libuv 1.52.1). Each child sleeps 3 s; its type is read from `lsappinfo list` by pid
after 1.5 s. Every Electron row needs the app's `runAsNode` fuse on; with it off the binary
ignores `ELECTRON_RUN_AS_NODE` and launches the GUI app. Check it without executing the app and
run the probe only if this prints `on in every slice` (a universal binary carries one fuse wire per
architecture):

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

| child | LaunchServices type |
|---|---|
| main binary, `ELECTRON_RUN_AS_NODE=1`, `process.title = "x"` | `Foreground` (Dock tile) |
| main binary, `ELECTRON_RUN_AS_NODE=1`, no title | no entry |
| `Code - Insiders Helper` (`LSUIElement`), `ELECTRON_RUN_AS_NODE=1`, title set | `UIElement` (no tile) |
| real `node`, title set | `BackgroundOnly` (no tile) |
| main binary as Node, title set, `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES=0` | `Foreground` |

```sh
B="/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders"
ELECTRON_RUN_AS_NODE=1 "$B" -e 'process.title="fp-probe"; setTimeout(()=>{},3000)' & p=$!
sleep 1.5
lsappinfo list | awk -v P="pid = $p " 'index($0,P){ match($0,/type="[^"]*"/); print substr($0,RSTART,RLENGTH) }'
wait $p
```

The loop in `electron-execpath-child-launches-gui-app` lists every Foreground instance of an app
binary with its parent, which tells this case apart from a GUI launch: here the child keeps
running and does its work.

## Cause

Assigning `process.title` calls libuv's `uv_set_process_title()`. On macOS libuv implements it by
checking the process in with LaunchServices, passing the main bundle's Info.plist
(`LSApplicationCheckIn`), and then setting the display name (`darwin-proctitle.c`). For a
process whose executable sits in an app bundle, that bundle is the app. The main bundle has no
`LSUIElement`, so the child becomes a Foreground app with its own Dock tile, named after the
title and with no icon. The Helper bundle sets `LSUIElement`, so the same call yields
`UIElement`; a real `node` outside any bundle checks in as `BackgroundOnly`.

`ELECTRON_RUN_AS_NODE` does not help, because Node mode still runs inside the app's main
executable. The title is often set by a dependency's CLI entry point, outside the app's control.

libuv PR #5370 (merged 2026-10-23) reads `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES` at startup, and
`0` skips LaunchServices. No libuv release contains it yet (v1.53.0, tagged 2026-09-24, is
older), and the probe above, on libuv 1.52.1, still registered `Foreground` with it set.

## Workaround

- Run Node-mode children on `process.helperExecPath` (the `LSUIElement` Helper), as Electron's own
  `child_process.fork()` does on macOS, or through `utilityProcess.fork()`, or with a bundled real
  `node` binary. On macOS 27.0 all three kept the child out of the Dock whatever title it set.
  On macOS 27.2 an unbundled program below the app that checks in with LaunchServices registered
  under the app's identity and flashed its icon (`macos-unbundled-helper-registers-as-ancestor-app`).
  A bundled real `node` that sets a title is such a program, so that variant is INFERRED to
  flash there too; it was not tested on 27.2, so verify it with the probe before relying on it.
- Avoid relying on "do not set process.title": third-party CLIs set it themselves.
- Once the app's Node ships a libuv that includes PR #5370, `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES=0`
  in the child's environment also stops the check-in. Verify with the probe above before relying on
  it.

## Sources

- [github.com/deepseek-ai/deepseek-harness/discussions/12396](https://github.com/deepseek-ai/deepseek-harness/discussions/12396)
- [libuv/libuv: src/unix/darwin-proctitle.c](https://github.com/libuv/libuv/blob/fea3610e5d8c30aa927adc1b935281de6b961117/src/unix/darwin-proctitle.c#L185-L240)
- [libuv/libuv#5370](https://github.com/libuv/libuv/pull/5370)
- [nodejs.org/api/process.html#processtitle](https://nodejs.org/api/process.html#processtitle)
- [electron/electron: lib/node/init.ts](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/lib/node/init.ts#L24-L40)
- [electron/electron: shell/renderer/resources/mac/Info.plist](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/shell/renderer/resources/mac/Info.plist#L11-L12)
- [www.electronjs.org/docs/latest/api/utility-process](https://www.electronjs.org/docs/latest/api/utility-process)
