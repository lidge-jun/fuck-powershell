---
id: workaround-keep-secrets-off-pty-transcript
type: Workaround
label: "keep secrets off the PTY transcript"
---

## Definition

Pass secrets outside the PTY (env var, file, non-PTY stdin) or to a non-echoing prompt; if they must be typed, leave the whole interaction out of the transcript until a protocol-defined completion point, not the echo of Enter.
