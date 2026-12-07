---
id: mechanism-cold-module-autoload-discovery
type: Mechanism
label: "cold module autoload discovery"
---

## Definition

Resolving an unloaded PowerShell command can require module discovery; with a cold module analysis cache, that work can consume a bounded invocation's deadline before the requested operation completes.
