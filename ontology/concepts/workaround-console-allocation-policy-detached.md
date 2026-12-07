---
id: workaround-console-allocation-policy-detached
type: Workaround
label: "console allocation policy detached"
---

## Definition

Embed consoleAllocationPolicy=detached in a console-subsystem exe's manifest so that Windows 11 24H2 (build 26100) and later give it no console unless it asks for one. Older Windows ignores the setting.
