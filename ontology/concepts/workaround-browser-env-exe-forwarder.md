---
id: workaround-browser-env-exe-forwarder
type: Workaround
label: "BROWSER points at a real executable"
---

## Definition

Set BROWSER to a real .exe (the browser itself or a small compiled forwarder) to remove the implicit cmd.exe hop for consumers that spawn it without a shell; one that adds its own shell still needs escaping. For Python's webbrowser only, a %s command with forward-slash paths also works.
