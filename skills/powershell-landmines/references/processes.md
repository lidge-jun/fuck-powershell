
# relaunching a macOS app with open -n brings it to the front, stealing focus from the app the person is using

Applies: macos · session gui
Seen on: macos 26.6.2 arm64 · goat-si/goat#4157

## Symptom

A background app restarts itself (an automatic update, a crash recovery) while the person works
in another app. Focus jumps to Finder when the old instance quits and then to the relaunched app,
so keystrokes land in the wrong window. OBSERVED on a fresh macOS 26.6.2 arm64 VM: focus went to
Finder at 21:51:34 and back at 21:51:37 during GOAT 2's update restart.

## Repro

```sh
# while another app is frontmost
osascript -e 'quit app "MyApp"'; open -n /Applications/MyApp.app      # MyApp comes to the front
osascript -e 'quit app "MyApp"'; open -n -g /Applications/MyApp.app   # stays in the background
```

An Electron app that opens its first window with `win.show()` + `win.focus()` activates itself
even when it was launched with `-g`.

## Cause

Two activations stack up. `open` asks LaunchServices to launch the app and activate it unless
`-g` is given, and the app's own first window activates it again when it calls `show()` and
`focus()`. Quitting the frontmost app also hands focus to Finder in between.

## Workaround

- Relaunch with `open -n -g <app>` and pass a flag (GOAT 2 uses `--args --goat2-background-relaunch`)
  that tells the new instance to show its first window with `showInactive()`.
- Restart automatically only while the person is away (system idle time), never in the middle of
  their work.
- The source did not verify the combined fix end to end on a signed build (its NOT RUN list);
  check both activations when you apply it.


---


# a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own

Applies: macos
Seen on: macos 27.0 · goat-si/goat#4135

## Symptom

A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or
other tools that read the protected folder. While the host runs, the children work. When the
host stops or restarts and a child keeps running, that child's next access to the same folder
either fails at once (a system tool such as `/usr/bin/git`) or raises a new prompt in the child's
own name and blocks.

## Repro

Measured on macOS 27.0 with tccd's log open (`log stream --predicate 'subsystem == "com.apple.TCC"'`):

1. A granted parent starts a child that sleeps, then reads a file on the external volume.
2. Control: the parent stays alive; the read is attributed to the parent and allowed.
3. The parent exits before the read: the child is now its own responsible process. An Apple
   platform binary is denied immediately ("Platform binary prompting is Deny"); any other binary
   prompts and the read blocks.

## Cause

TCC attributes each request to the responsible process, normally the app or launchd job that
started the chain, and checks that process's grant. When the responsible process exits, a
surviving child becomes responsible for itself and is judged by its own binary, which has no
grant. Daemons that are handed to launchd, or started with responsibility disclaimed, are their
own responsible process from the start.

## Workaround

- Keep the process that holds the grant alive while its children touch protected locations,
  and stop children before (or together with) the parent.
- A child that must outlive its parent (a terminal server, a daemon) needs its own stable
  identity and its own one-time grant: start it deliberately as its own responsible process from
  a stable path (see tcc-grant-follows-binary-path).
- Treat an immediate EPERM from a system tool after a parent restart as this case, not as a
  file permission problem.
