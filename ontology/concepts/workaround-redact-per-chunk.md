---
id: workaround-redact-per-chunk
type: Workaround
label: "redact each PTY read separately"
---

## Definition

Search each read() of PTY output for the secret and mask matches before recording.

## Why it's unsafe

The echo is split across reads following the input writes, so no single read need contain the secret; and an edited secret echoes differently on Unix (keystrokes with erases) and ConPTY (the repainted value), so matching the written bytes or the final value each misses on one platform.
