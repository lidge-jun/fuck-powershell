---
id: mechanism-listen-event-tap-tcc
type: Mechanism
label: "listen event tap tcc"
---

## Definition

Creating any CGEvent tap, even listen-only and pointer-only, makes WindowServer ask tccd for kTCCServiceListenEvent (Input Monitoring), which prompts when no grant exists. Polling CGEventSource idle times does not prompt.
