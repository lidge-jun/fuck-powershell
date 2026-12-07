---
id: mechanism-unix-socket-address-length
type: Mechanism
label: "Unix socket address has a fixed path byte budget"
---

## Definition

A pathname Unix socket address has a fixed-size sun_path field; the full encoded pathname and terminating NUL must fit.
