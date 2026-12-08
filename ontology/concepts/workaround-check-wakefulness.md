---
id: workaround-check-wakefulness
type: Workaround
label: "check power wakefulness as well as the keyguard"
---

## Definition

Treat a device as ready only when dumpsys power reports mWakefulness=Awake (or isInteractive is true) and the keyguard is dismissed; wake with KEYCODE_WAKEUP, not the KEYCODE_POWER toggle.
