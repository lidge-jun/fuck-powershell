---
id: node-watch-conpty-helper-ipc
title: "Node watch messages can collide with Windows node-pty helper IPC"
category: ci-agents
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/b21f3b71913370a1a650a61fd9082f992d40e657
  - https://github.com/goat-si/goat/blob/b21f3b71913370a1a650a61fd9082f992d40e657/patches/node-pty@1.2.0-beta.15.patch#L1-L35
ontology:
  affects: [env-windows, runtime-node]
  invokes: [command-node]
  manifests_as: [error-node-pty-helper-crash]
  caused_by: [mechanism-node-watch-helper-ipc]
  related_to: [case:detached-child-console-windows, case:ancestor-watch-child-churn]
---

# Node watch messages can collide with Windows node-pty helper IPC

## Symptom

OBSERVED: the cited commit is titled "prevent Windows PTY helper crashes in watch mode". Its patch for node-pty 1.2.0-beta.15 says Node watch mode sends messages through helper IPC. It does not record a stack trace, Node version, or a standalone triggering workload.

## Repro

Candidate experiment on Windows: install node-pty 1.2.0-beta.15 in a scratch Node project, start a script that creates a PowerShell PTY using `node --watch`, and exercise the application's Windows console process-list queries. Compare with the same script run without `--watch`, recording helper messages and errors. The patch identifies both the output worker and the forked console-list helper; the exact workload that triggers the crash is not established by this commit, so this is an investigation sketch rather than a confirmed reproducer.

## Cause

OBSERVED: the patch says watch mode reports dependencies through worker messages and sends its own messages over the helper's IPC channel. It changes the Windows ConPTY output worker and console-list fork to omit `WATCH_REPORT_DEPENDENCIES` from their environment and use empty `execArgv`, and checks that `consoleProcessList` is an array before accepting a response. INFERRED: the helper protocol and watch reporting can be confused when they share a channel; the diff alone does not identify which message caused a particular crash.

## Workaround

For affected versions, isolate protocol helpers from inherited watch configuration and validate message shape before acting. The cited project patches both helper creation sites; `execArgv: []` also removes other inherited Node flags, so check whether those flags are required. Test the version in use before applying a version-specific patch.

## Verification note

No Windows reproduction was run this round. The commit describes the failure and mitigation but does not establish a minimal standalone reproducer or the affected Node versions.
