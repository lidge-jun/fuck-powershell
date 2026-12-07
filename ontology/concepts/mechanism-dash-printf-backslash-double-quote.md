---
id: mechanism-dash-printf-backslash-double-quote
type: Mechanism
label: "A printf format that escapes double quotes produces invalid JSON under dash"
---

## Definition

Single-quoted shell strings pass the backslash to printf. Dash retains this unsupported escape in the format, while Bash drops it; the stray backslash makes the generated JSON invalid.
