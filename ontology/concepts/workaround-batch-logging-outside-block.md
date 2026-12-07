---
id: workaround-batch-logging-outside-block
type: Workaround
label: "move batch logging outside block"
---

## Definition

Branch to a top-level batch label before expanding a potentially parenthesized date in a log line, so its closing parenthesis is not parsed as the end of a surrounding block.
