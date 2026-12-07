---
id: macos-acl-display-names-not-uid
title: "A macOS ACL display name does not prove a principal's UID"
category: permissions
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · parser reproduction used recorded listing; no same-named macOS account created"
refs:
  - https://github.com/lidge-jun/opencodex/issues/6017
  - https://github.com/lidge-jun/opencodex/pull/6019
  - https://github.com/lidge-jun/opencodex/pull/6023
  - https://github.com/lidge-jun/opencodex/pull/6059
ontology:
  affects: [env-macos]
  caused_by: [mechanism-macos-acl-display-name-identity]
  mitigated_by: [workaround-reject-unverified-acl-principal]
---

# A macOS ACL display name does not prove a principal's UID

## Symptom

OBSERVED in a parser reproduction using a recorded ACL listing: an effective `user:0 allow write` entry was accepted as root by a plugin trust check. The security implication for a non-root account literally named `0` is INFERRED; the fix's author says no such live macOS account was created. A competing proposed fix kept trusting `user:root` and was rejected as incomplete.

## Repro

Inspect a file's ACL on macOS (not run here):

```sh
/bin/ls -lebd -- /path/to/file
```

A listing that displays `user:0` or `user:root` is not itself a UID lookup. The recorded parser reproduction and its controls are described in the linked issue and fix PR; the command alone does not reproduce the vulnerable parser.

## Cause

The listing resolves ACL identities to directory record names. INFERRED: comparing the displayed string with `0` or `root` cannot independently establish UID 0, because it is a name rather than a verified numeric identity.

## Workaround

The fix in #6019, carried in merge train #6059, removes both name-only root exceptions and rejects otherwise untrusted effective write grants; owner and current-user controls remain. If root trust is required, bind the actual ACL identity to an authoritative UID or UUID lookup rather than treating its displayed name as proof. Preserve conservative handling of unresolved identities.
