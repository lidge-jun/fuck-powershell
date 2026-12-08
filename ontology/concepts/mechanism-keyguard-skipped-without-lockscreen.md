---
id: mechanism-keyguard-skipped-without-lockscreen
type: Mechanism
label: "no keyguard is shown when the lock screen is None"
---

## Definition

With the screen lock set to None, SystemUI skips the keyguard (unless the SIM is locked or missing, or the keyguard is forced), so keyguard state stays 'unlocked' while the screen is off; interactivity is the separate power wakefulness state.
