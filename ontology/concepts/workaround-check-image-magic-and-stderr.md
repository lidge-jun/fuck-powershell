---
id: workaround-check-image-magic-and-stderr
type: Workaround
label: "check the image signature before decoding"
---

## Definition

Verify the PNG or JPEG signature of bytes from adb exec-out before decoding, surface leading text as the error, and use adb shell with the shell protocol or write-then-pull when the exit status matters.
