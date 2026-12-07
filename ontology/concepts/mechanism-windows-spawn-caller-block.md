---
id: mechanism-windows-spawn-caller-block
type: Mechanism
label: "Windows process creation blocks its caller"
---

## Definition

A slow Windows process creation call occupies the calling thread, delaying event-loop callbacks if launch runs on that thread.
