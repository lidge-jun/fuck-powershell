---
id: workaround-sign-nested-native-code
type: Workaround
label: "sign nested native code"
---

## Definition

Before packaging, sign each native addon with the release Developer ID, hardened runtime and secure timestamp, then verify each signature. Sign and verify the enclosing bundle as part of the normal release pipeline.
