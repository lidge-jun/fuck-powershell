---
id: mechanism-input-text-virtual-keymap-only
type: Mechanism
label: "input text types only what the virtual key map can produce"
---

## Definition

adb shell input text converts the string to key events through the virtual keyboard's KeyCharacterMap; getEvents returns null for characters the map cannot produce (CJK, emoji), and the command throws a NullPointerException.
