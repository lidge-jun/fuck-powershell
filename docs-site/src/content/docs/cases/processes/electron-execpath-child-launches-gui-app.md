---
title: "process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node"
description: "OBSERVED in GOAT 2 (Nightly) goat2-v0.1.0-nightly.20261207.4 on macOS 27 (goat-si/goat#4288): a GOAT 2 icon appears and disappears at the end of the Dock every few seconds, idle or busy. lsappinfo showed short-lived…"
fp: {"id":"electron-execpath-child-launches-gui-app","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27 · goat-si/goat#4288","macos 27.0 arm64 · first-party probe 2026-12-07"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-git","label":"git"},{"id":"command-gh","label":"gh"}],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-electron-execpath-is-app-binary","label":"electron execpath is app binary"}],"fixes":[{"id":"workaround-electron-run-as-node-child-only","label":"electron run as node child only"},{"id":"workaround-electron-helper-or-utility-process","label":"electron helper or utility process"}],"unsafe":[{"id":"workaround-export-electron-run-as-node","label":"export electron run as node"}],"refs":[{"url":"https://github.com/goat-si/goat/issues/4288","label":"goat-si/goat#4288"},{"url":"https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/main.ts#L9","label":"goat-si/goat: apps/forge-helper/src/main.ts"},{"url":"https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/host/process.ts#L194-L196","label":"goat-si/goat: apps/forge-helper/src/host/process.ts"},{"url":"https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/desktop/src/backend/forgeHelperEnv.ts#L1-L6","label":"goat-si/goat: apps/desktop/src/backend/forgeHelperEnv.ts"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/lib/node/init.ts#L24-L40","label":"electron/electron: lib/node/init.ts"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/shell/renderer/resources/mac/Info.plist#L11-L12","label":"electron/electron: shell/renderer/resources/mac/Info.plist"},{"url":"https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/docs/tutorial/fuses.md#L26-L36","label":"electron/electron: docs/tutorial/fuses.md"},{"url":"https://www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node","label":"www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node"},{"url":"https://www.electronjs.org/docs/latest/api/utility-process","label":"www.electronjs.org/docs/latest/api/utility-process"},{"url":"https://github.com/cheaper-inference/OmniRoute/issues/7941","label":"cheaper-inference/OmniRoute#7941"},{"url":"https://github.com/langchain-ai/openwiki/issues/1013","label":"langchain-ai/openwiki#1013"},{"url":"https://github.com/langchain-ai/openwiki/pull/1016","label":"langchain-ai/openwiki#1016"}],"summary":"OBSERVED in GOAT 2 (Nightly) goat2-v0.1.0-nightly.20261207.4 on macOS 27 (goat-si/goat#4288): a GOAT 2 icon appears and disappears at the end of the Dock every few seconds, idle or busy. lsappinfo showed short-lived…","fixAnchor":"workaround","src":"cases/macos/processes/electron-execpath-child-launches-gui-app.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","title":"A scheduled service can miss health deadlines at the default priority","os":["windows"]},{"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","title":"An orphan child can keep a runner waiting for pipe EOF","os":["macos"]},{"id":"bun-spawnsync-timeout-hang","category":"processes","title":"Bun spawnSync can spin beyond its own timeout","os":["macos","linux"]},{"id":"macos-lsof-removable-volume-stall","category":"env-paths","title":"macOS lsof can stall during removable volume activity","os":["macos"]}]}
---

## Symptom

OBSERVED in GOAT 2 (Nightly) `goat2-v0.1.0-nightly.20261207.4` on macOS 27 (goat-si/goat#4288): a
GOAT 2 icon appears and disappears at the end of the Dock every few seconds, idle or busy.
`lsappinfo` showed short-lived `GOAT 2 (Nightly)` instances registered as `type="Foreground"`,
living well under a second, whose parent was the app's own forge helper process.

It is not only a Dock flash. The fix lane's comment on the same issue reports that through the
helper's process port `git --version` timed out after 20 s, against 51 ms with the helper under
plain `node`: forge `git`/`gh` commands fail in the packaged app. Dev and test runs use a real
`node` binary, so no test saw any of it.

## Repro

Detection, read-only. It prints pids, the LaunchServices type, whether the LaunchServices display
name equals the app binary's own name, and the parent's executable path. It never prints argv,
environment, or the display name itself, which a child can set to any string through
`process.title`. Point `APP` at the suspect app's main binary and run it while the app spawns
children:

```sh
APP='/Applications/GOAT 2 (Nightly).app/Contents/MacOS/GOAT 2 (Nightly)'   # the app's main binary
end=$((SECONDS + 30))
while [ $SECONDS -lt $end ]; do
  lsappinfo list | awk -v exe="executable path=\"$APP\"" '
    /^ *[0-9]+\) "/ { n = $0; sub(/^ *[0-9]+\) "/, "", n); sub(/" ASN:.*/, "", n) }
    index($0, exe) { hit = 1; next }
    hit && /pid = [0-9]+/ {
      match($0, /pid = [0-9]+/); p = substr($0, RSTART + 6, RLENGTH - 6)
      t = match($0, /type="[^"]*"/) ? substr($0, RSTART, RLENGTH) : "type=?"
      print p "\t" t "\t" n; hit = 0 }' |
  while IFS="$(printf '\t')" read -r pid type name; do
    ppid=$(ps -o ppid= -p "$pid" | tr -d ' ')
    pexe=$(lsof -a -p "$ppid" -d txt -Fn 2>/dev/null | sed -n 's/^n//p' | head -1)
    if [ "$name" = "$(basename "$APP")" ]; then which=app-name; else which=other-name; fi
    echo "pid=$pid $type name=$which parent=$ppid parent_exe=$pexe"
  done
  sleep 0.1
done | sort -u
```

The parent's executable comes from its `txt` mapping in `lsof`; `ps -o comm=` is not used
because it reports the process's argv[0], which the spawner chooses.

A healthy app prints its own long-lived main pid and nothing else. An additional
`type="Foreground"` pid whose parent is one of the app's own processes is a candidate, not a
verdict. Two known explanations produce it: a GUI launch of the app binary, and a Node-mode child
that set `process.title` (`macos-electron-node-process-title-dock-icon`). Name and lifetime are
hints only: a GUI launch usually shows `name=app-name` and a titled child `other-name`, and a
single-instance GUI launch quits quickly, but a short-lived titled child or an app without a
single-instance lock breaks either hint. Confirm with independent evidence of what the child did:
whether the work it was spawned for completed, and how the spawner builds the child's command and
environment. In GOAT 2 the fix lane's timing showed the commands never ran, and the source showed
`process.execPath` spawned with `env: {}`.

The spawn shape, inside a process that itself was started as `ELECTRON_RUN_AS_NODE=1 <app binary> helper.js`:

```js
delete process.env.ELECTRON_RUN_AS_NODE;              // keep it away from git and gh
spawn("/bin/sh", ["-c", wrapper, "w", process.execPath, "--no-warnings", "-e", script], { env: {} });
// the -e script never runs; LaunchServices registers a new Foreground instance of the app
```

Not rerun here as written, because it starts a second copy of an installed app. A first-party
probe on macOS 27.0 arm64 (2026-12-07) hit the same outcome through the other door:
`ELECTRON_RUN_AS_NODE=1 /Applications/Obsidian.app/Contents/MacOS/Obsidian -e '...'` opened the
full Obsidian app (window, update check) instead of running the script, because Obsidian ships
with the `runAsNode` fuse off (fuse wire `00000001`) and ignores the variable.

## Cause

`process.execPath` is the executable of the current process. In a Node-mode child of an Electron
app that is the app's main binary (`Contents/MacOS/<App>`), not a `node` binary. That binary
behaves as Node only while `ELECTRON_RUN_AS_NODE` is set and the app's `runAsNode` fuse is on;
otherwise it starts the Electron app.

In GOAT 2 the host starts the forge helper as `ELECTRON_RUN_AS_NODE=1 <app binary>`
(`forgeHelperEnv.ts`). The helper then deletes the variable from its own environment
(`apps/forge-helper/src/main.ts:9`), so that `git` and `gh` never inherit it, and on macOS and
Linux runs every command through `/bin/sh -c <wrapper> forge-wrapper process.execPath --no-warnings
-e <script>` with `env: {}` (`apps/forge-helper/src/host/process.ts:196`). The wrapper is therefore
the GUI app. LaunchServices registers it as a Foreground app (the Dock tile), the single-instance
check makes it quit, and the Node script that should run the command never starts, so the caller
waits until its timeout. Nothing in the error says that a GUI app was launched.

Electron's own `child_process.fork()` shows what a Node-mode child needs: it sets
`ELECTRON_RUN_AS_NODE=1` on the child and, on macOS, replaces `execPath` with
`process.helperExecPath`, the Helper bundle whose Info.plist sets `LSUIElement`
(`lib/node/init.ts`). Its source comment states the failure directly: without Node mode "the child
would start another copy of the app instead". A hand-built `spawn(process.execPath, ...)` gets
neither the variable nor the Helper.

The same mechanism elsewhere: OmniRoute #7941, where a Helper-path lookup failed and fell back to
`process.execPath`, leaving a second Dock icon; OpenWiki #1013, where the MCP SDK's default
environment allowlist dropped the variable, the bridge child started as VS Code, handed off to the
running instance and exited (`MCP error -32000: Connection closed`).

Linux: not observed. The same spawn starts the Linux app binary without Node mode, and the issue
asks for the same check on Linux packaged builds.

## Workaround

- Set `ELECTRON_RUN_AS_NODE=1` on the Node-mode child only, when the parent runs inside Electron
  (`process.versions.electron` is set), and keep it out of the environment of the real command that
  child runs (`git`, `gh`, a shell). This is the fix direction in goat-si/goat#4288; OpenWiki PR
  #1016 forwards the variable to its bridge the same way.
- On macOS, spawn Node-mode children with `process.helperExecPath` (the `LSUIElement` Helper) rather
  than `process.execPath`, or use `utilityProcess.fork()` or a real `node` binary. With the
  `runAsNode` fuse off, no Electron binary can run as Node: `fork()` throws and the variable is
  ignored, so use `utilityProcess.fork()` or a real `node` binary.
- Test the packaged path. A test that runs the process port with an `execPath` that needs
  `ELECTRON_RUN_AS_NODE` fails before the fix; a dev run with real `node` cannot.
- Exporting `ELECTRON_RUN_AS_NODE=1` for the whole helper or host environment is unsafe: every child,
  including shells and agent sessions, inherits it, and an Electron app they start with the
  `runAsNode` fuse on (the default) then runs as Node
  (`electron-run-as-node-leaks-into-electron-apps`).

## Sources

- [goat-si/goat#4288](https://github.com/goat-si/goat/issues/4288)
- [goat-si/goat: apps/forge-helper/src/main.ts](https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/main.ts#L9)
- [goat-si/goat: apps/forge-helper/src/host/process.ts](https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/forge-helper/src/host/process.ts#L194-L196)
- [goat-si/goat: apps/desktop/src/backend/forgeHelperEnv.ts](https://github.com/goat-si/goat/blob/fb6fe139a9c776edddfeba30f71e69ecc24314b4/apps/desktop/src/backend/forgeHelperEnv.ts#L1-L6)
- [electron/electron: lib/node/init.ts](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/lib/node/init.ts#L24-L40)
- [electron/electron: shell/renderer/resources/mac/Info.plist](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/shell/renderer/resources/mac/Info.plist#L11-L12)
- [electron/electron: docs/tutorial/fuses.md](https://github.com/electron/electron/blob/ec6e04945b217e661e38e00daa0a3118077884ac/docs/tutorial/fuses.md#L26-L36)
- [www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node](https://www.electronjs.org/docs/latest/api/environment-variables#electron_run_as_node)
- [www.electronjs.org/docs/latest/api/utility-process](https://www.electronjs.org/docs/latest/api/utility-process)
- [cheaper-inference/OmniRoute#7941](https://github.com/cheaper-inference/OmniRoute/issues/7941)
- [langchain-ai/openwiki#1013](https://github.com/langchain-ai/openwiki/issues/1013)
- [langchain-ai/openwiki#1016](https://github.com/langchain-ai/openwiki/pull/1016)
