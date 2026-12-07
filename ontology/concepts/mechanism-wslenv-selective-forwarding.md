---
id: mechanism-wslenv-selective-forwarding
type: Mechanism
label: "WSL interop selectively forwards environment variables"
---

## Definition

WSL interop uses WSLENV to select and optionally translate environment variables crossing between Windows and Linux; an ordinary Windows variable is not automatically passed merely because it exists in the launcher environment.
