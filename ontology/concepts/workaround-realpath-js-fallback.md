---
id: workaround-realpath-js-fallback
type: Workaround
label: "retry failed native resolution using JavaScript realpath"
---

## Definition

On native realpath NotFound, attempt Node's JavaScript realpath and keep file type and authorization checks on the resolved result; fail if resolution fails.
