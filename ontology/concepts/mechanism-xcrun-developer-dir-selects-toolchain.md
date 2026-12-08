---
id: mechanism-xcrun-developer-dir-selects-toolchain
type: Mechanism
label: "xcrun searches only the active developer directory"
---

## Definition

xcrun finds tools in DEVELOPER_DIR or the xcode-select choice; the Command Line Tools package has no simctl or devicectl, which ship only inside Xcode.
