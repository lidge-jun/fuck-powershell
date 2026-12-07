---
id: mechanism-exe-only-bare-name-lookup
type: Mechanism
label: "exe only bare name lookup"
---

## Definition

Rust std's Command searches PATH for a bare program name with only .exe appended. It ignores PATHEXT, so npm.cmd, codex.cmd and other batch shims are never found by name.
