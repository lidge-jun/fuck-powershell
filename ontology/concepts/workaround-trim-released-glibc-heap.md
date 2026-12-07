---
id: workaround-trim-released-glibc-heap
type: Workaround
label: "trim released glibc heap"
---

## Definition

After releasing large allocations, request that glibc return eligible free pages to the operating system.
