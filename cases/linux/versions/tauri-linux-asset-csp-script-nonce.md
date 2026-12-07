---
id: tauri-linux-asset-csp-script-nonce
title: "Tauri CSP rewriting can block an asset-protocol bootstrap script"
category: versions
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Debian version-unrecorded · lidge-jun/opencodex#5416"
refs:
  - https://github.com/lidge-jun/opencodex/issues/5416
  - https://github.com/lidge-jun/opencodex/pull/5445
  - https://github.com/lidge-jun/opencodex/commit/1e233a4bd13fc5707d15db9f81ce942786dc6b4f
  - https://github.com/lidge-jun/opencodex/blob/1e233a4bd13fc5707d15db9f81ce942786dc6b4f/desktop/ui/index.html#L55-L69
ontology:
  affects: [env-linux]
  caused_by: [mechanism-tauri-csp-nonce-rewrite]
  mitigated_by: [workaround-tauri-inline-script-nonce]
---

# Tauri CSP rewriting can block an asset-protocol bootstrap script

## Symptom

OBSERVED in a Debian-packaged Tauri desktop app on GNOME: the static bootstrap page displayed, but its JavaScript did not run. Fetching the asset returned HTTP 200 with JavaScript content; removing the configured CSP made the checklist render. Adding the asset origin or `unsafe-inline` did not restore execution.

## Repro

Historical procedure, not rerun here: install the affected Debian build (application version 2.61.0) in GNOME, launch the bootstrap window with its configured CSP, and compare its behavior with CSP temporarily removed. Inspect the enforced policy and whether the script has a nonce.

## Cause

The issue's fix analysis identifies Tauri's nonce injection as targeting HTTP script sources while the bootstrap used the asset protocol. Its rewritten `script-src` contained nonces or hashes, making `unsafe-inline` ineffective; the relative script was not automatically tagged and, on the measured Linux setup, its asset origin did not satisfy 'self'. A trial external script carrying the token still did not run.

## Workaround

The reported fix inlined the bootstrap script with `nonce="__TAURI_SCRIPT_NONCE__"` while retaining the policy. The issue reports that the checklist then rendered in the Linux session. Verify the built webview under the actual enforced policy rather than only inspecting source files.
