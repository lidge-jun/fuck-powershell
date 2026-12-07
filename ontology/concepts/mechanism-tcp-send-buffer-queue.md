---
id: mechanism-tcp-send-buffer-queue
type: Mechanism
label: "TCP send buffer hides backpressure"
---

## Definition

A TCP socket can buffer writes in the kernel even when the remote application is not reading, delaying application-level backpressure.
