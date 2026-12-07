---
id: mechanism-glibc-retains-free-heap
type: Mechanism
label: "glibc retains freed heap"
---

## Definition

Freed allocations may remain in glibc allocator arenas rather than being returned immediately to the operating system.
