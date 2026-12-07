
# A signal-zero permission error does not mean a process has exited

Applies: linux
Seen on: linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b

## Symptom

OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's lock.

## Repro

The incident recorded `kill(1777, 0)` returning EPERM for an existing root-owned thread. A reproduction requires an existing process the caller lacks permission to signal; it was not run in this drafting lane.

## Cause

INFERRED: signal zero checks existence and permission without delivering a signal. EPERM is a permission result, not proof of absence; ESRCH indicates no matching process in the caller's PID namespace.

## Workaround

Distinguish ESRCH from EPERM and other errors. Preserve an unknown holder unless independent creation identity and namespace evidence prove the record stale; permissions can also prevent that comparison.


---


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


# A recycled PID can make a stale owner record block startup

Applies: linux
Seen on: linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b

## Symptom

OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale files reproduced the refusal.

## Repro

The recorded incident can be reproduced by restoring the old process state files on the affected release after the PID has been assigned to an inaccessible process. No safe deterministic PID-reuse command is claimed here; this reproduction was not run in this drafting lane.

## Cause

INFERRED: PIDs name current processes, not durable identities. Reuse across reboot can make a stale record point to an unrelated owner; a signal probe alone cannot identify the original process.

## Workaround

Record and compare boot and creation identity in the relevant PID namespace before treating a holder as the same process. If identity cannot be established, retain the uncertainty rather than signal an unrelated process or delete its state.


---


# A detached descendant can escape a process-group cleanup

Applies: linux
Seen on: linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@f1346a3313ed9e0d9d78c5bf7a0750766c18f40b

## Symptom

OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.

## Repro

The cited test repeatedly spawns detached descendants while a deadline fires and checks the recorded PIDs after cleanup. It was not rerun in this drafting lane.

## Cause

INFERRED: a detached child can enter a new session and process group, so signalling the original group alone does not reach it. A one-time descendant snapshot can also miss a concurrent fork.

## Workaround

Track owned descendants, discover new descendants while ending the tree, and wait for them to stop executing. The cited Linux implementation stops each member, reads its children, kills the discovered members and waits with a bounded limit; failures and permission limits can prevent complete cleanup. PID reuse also needs consideration.


---


# A child can remain after SIGTERM and stall cleanup

Applies: linux
Seen on: linux ubuntu version-unrecorded · lidge-jun/opencodex@618809da1d00ee9c80f7473b83db29cc1729cc55

## Symptom

OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID was reported.

## Repro

Start a child that installs a SIGTERM handler which does not exit, wait for the handler to be installed, then send SIGTERM and observe that it continues; send SIGKILL and wait for exit. This demonstration was not run here.

## Cause

INFERRED: SIGTERM can be caught or ignored, so successfully sending it does not establish termination. The recorded survivor has no proven signal disposition.

## Workaround

A general mitigation, not demonstrated by the cited fix: keep ownership until exit is observed; send SIGTERM, wait a bounded grace period, then send SIGKILL to a still-owned child and reap it. Guard against PID reuse and do not assume killing one PID kills descendants.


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


---


# Signal zero can count a zombie as a running process

Applies: linux
Seen on: linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@1c88e22fd32df78e980cc2bafdd798c55a77b244

## Symptom

OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.

## Repro

The cited test starts a detached grandchild, kills the tree at the deadline, and checks its PID using `process.kill(pid, 0)`. A delayed reaper can leave state `Z` at the check. This reproduction was not rerun here.

## Cause

A zombie has exited but retains a process-table entry until reaped; a successful existence probe does not mean it is executing. INFERRED: process state and PID identity must be interpreted together because PID reuse can race the check.

## Workaround

On Linux read `/proc/<pid>/stat` and treat state `Z` as no longer executing when that is the question. Reap owned children with wait; account for process disappearance, PID reuse and inaccessible state separately.
