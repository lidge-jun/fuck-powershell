---
id: workaround-resign-standalone-output
type: Workaround
label: "resign standalone output"
---

## Definition

After the final executable mutation, reseal it with `codesign --force --sign - PATH` for a local ad-hoc build. The cited release process subsequently signs with Developer ID; ad-hoc signing alone is not a notarized distribution signature.
