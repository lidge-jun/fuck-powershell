---
id: mechanism-verbatim-canonical-path
type: Mechanism
label: "verbatim canonical path"
---

## Definition

Rust's std::fs::canonicalize on Windows returns extended-length \\?\C:\ or \\?\UNC\ paths. Task Scheduler, git and shells store or expect the plain Win32 form, so string comparisons fail and some tools cannot open the path.
