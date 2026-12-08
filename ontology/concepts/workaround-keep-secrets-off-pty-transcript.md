---
id: workaround-keep-secrets-off-pty-transcript
type: Workaround
label: "keep secrets off the PTY transcript"
---

## Definition

Pass secrets outside the PTY (env var, file, non-PTY stdin) or to a non-echoing prompt; if they must be typed, pause transcript recording until the echo of Enter, or redact the reassembled stream rather than each read.
