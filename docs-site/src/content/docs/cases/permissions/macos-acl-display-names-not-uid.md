---
title: "A macOS ACL display name does not prove a principal's UID"
description: "OBSERVED in a parser reproduction using a recorded ACL listing: an effective user:0 allow write entry was accepted as root by a plugin trust check. The security implication for a non-root account literally named 0 is…"
fp: {"id":"macos-acl-display-names-not-uid","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · parser reproduction used recorded listing; no same-named macOS account created"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-macos-acl-display-name-identity","label":"macos acl display name identity"}],"fixes":[{"id":"workaround-reject-unverified-acl-principal","label":"reject unverified acl principal"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/6017","label":"lidge-jun/opencodex#6017"},{"url":"https://github.com/lidge-jun/opencodex/pull/6019","label":"lidge-jun/opencodex#6019"},{"url":"https://github.com/lidge-jun/opencodex/pull/6023","label":"lidge-jun/opencodex#6023"},{"url":"https://github.com/lidge-jun/opencodex/pull/6059","label":"lidge-jun/opencodex#6059"}],"summary":"OBSERVED in a parser reproduction using a recorded ACL listing: an effective user:0 allow write entry was accepted as root by a plugin trust check. The security implication for a non-root account literally named 0 is…","fixAnchor":"workaround","src":"cases/macos/permissions/macos-acl-display-names-not-uid.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex#6017](https://github.com/lidge-jun/opencodex/issues/6017)
- [lidge-jun/opencodex#6019](https://github.com/lidge-jun/opencodex/pull/6019)
- [lidge-jun/opencodex#6023](https://github.com/lidge-jun/opencodex/pull/6023)
- [lidge-jun/opencodex#6059](https://github.com/lidge-jun/opencodex/pull/6059)
