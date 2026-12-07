---
title: "a locked login keychain can stall a headless credential lookup"
description: "OBSERVED: an issue reports repeated locked-keychain prompts, 62 security runs and four securityd crash reports on macOS 27.0; it attributes the loop to timed-out lookups blocked on the unlock prompt. A separate…"
fp: {"id":"keychain-locked-headless","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 · https://github.com/lidge-jun/opencodex/issues/8161"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-keychain-lookup-blocked","label":"keychain lookup blocked"}],"mechanisms":[{"id":"mechanism-keychain-prompt-blocks-lookup","label":"keychain prompt blocks lookup"}],"fixes":[{"id":"workaround-keychain-async-backoff","label":"keychain async backoff"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/8161","label":"lidge-jun/opencodex#8161"},{"url":"https://github.com/lidge-jun/opencodex/pull/8327","label":"lidge-jun/opencodex#8327"},{"url":"https://github.com/lidge-jun/opencodex/pull/4186","label":"lidge-jun/opencodex#4186"},{"url":"https://github.com/lidge-jun/opencodex/commit/80d79b51a442af29010745953c06e5081ac41df5","label":"lidge-jun/opencodex@80d79b51a4"},{"url":"https://github.com/lidge-jun/opencodex/blob/80d79b51a442af29010745953c06e5081ac41df5/src/oauth/claude-keychain-read.ts#L1-L9","label":"lidge-jun/opencodex: src/oauth/claude-keychain-read.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/12c248f52bed88ea13be5b284c79a238feb592d1/devlog/_plan/260910_cursor_acp_bridge/060_done.md#L70-L74","label":"lidge-jun/opencodex: devlog/_plan/260910_cursor_acp_bridge/060_done.md"}],"summary":"OBSERVED: an issue reports repeated locked-keychain prompts, 62 security runs and four securityd crash reports on macOS 27.0; it attributes the loop to timed-out lookups blocked on the unlock prompt. A separate…","fixAnchor":"workaround","src":"cases/macos/permissions/keychain-locked-headless.md","related":[]}
---

## Symptom

OBSERVED: an issue reports repeated locked-keychain prompts, 62 security runs and four securityd crash reports on macOS 27.0; it attributes the loop to timed-out lookups blocked on the unlock prompt. A separate investigation could not run an authenticated CLI handshake while its login keychain was locked.

## Repro

Not rerun here. With a locked login keychain and an existing generic-password item requiring unlock, run `security find-generic-password -s SERVICE -w` in a session where no one can answer the unlock prompt. Avoid printing secrets to logs.

## Cause

The issue reports that the lookup waits for the SecurityAgent prompt to be resolved. A synchronous caller can therefore stall. The source also reports that killing a pending lookup can cause securityd to abort and relock the keychain; this is an incident-specific observation, not a guaranteed outcome.

## Workaround

Unlock the keychain in an authorized interactive session. In unattended code, use an asynchronous lookup with a deadline, limit concurrent lookups and back off after timeouts; the cited reader stops waiting without killing the blocked child. Account for a child that may remain alive until the prompt is answered.

## Sources

- [lidge-jun/opencodex#8161](https://github.com/lidge-jun/opencodex/issues/8161)
- [lidge-jun/opencodex#8327](https://github.com/lidge-jun/opencodex/pull/8327)
- [lidge-jun/opencodex#4186](https://github.com/lidge-jun/opencodex/pull/4186)
- [lidge-jun/opencodex@80d79b51a4](https://github.com/lidge-jun/opencodex/commit/80d79b51a442af29010745953c06e5081ac41df5)
- [lidge-jun/opencodex: src/oauth/claude-keychain-read.ts](https://github.com/lidge-jun/opencodex/blob/80d79b51a442af29010745953c06e5081ac41df5/src/oauth/claude-keychain-read.ts#L1-L9)
- [lidge-jun/opencodex: devlog/_plan/260910_cursor_acp_bridge/060_done.md](https://github.com/lidge-jun/opencodex/blob/12c248f52bed88ea13be5b284c79a238feb592d1/devlog/_plan/260910_cursor_acp_bridge/060_done.md#L70-L74)
