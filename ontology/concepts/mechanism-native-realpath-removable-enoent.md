---
id: mechanism-native-realpath-removable-enoent
type: Mechanism
label: "native realpath fails on some removable volumes"
---

## Definition

On some Windows removable drives a native realpath lookup is reported to return ENOENT even when the file is readable and Node's JavaScript realpath can resolve it; the underlying cause is unknown.
