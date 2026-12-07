---
id: workaround-macos-ditto-zip-appledouble
type: Workaround
label: "macos ditto zip appledouble"
---

## Definition

Where metadata is not required, use ditto -c -k --norsrc --noextattr --noacl --keepParent and verify the resulting artifact. These flags discard metadata; check that the intended distribution does not need it.
