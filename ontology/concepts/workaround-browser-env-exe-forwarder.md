---
id: workaround-browser-env-exe-forwarder
type: Workaround
label: "BROWSER points at a real executable"
---

## Definition

Set BROWSER to a real .exe (the browser itself or a small compiled forwarder) so no consumer routes the URL through cmd.exe. For Python's webbrowser only, a %s command with forward-slash paths also works.
