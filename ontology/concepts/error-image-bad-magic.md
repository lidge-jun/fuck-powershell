---
id: error-image-bad-magic
type: ErrorSignature
label: "image does not start with its format signature"
---

## Definition

A decoder rejects a captured image because the bytes do not begin with the PNG (89 50 4E 47) or JPEG (FF D8 FF) signature, typically because text was written into the same stream.
