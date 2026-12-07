---
id: mechanism-user-namespace-unmapped-root-ownership
type: Mechanism
label: "Host root ownership can appear unmapped inside a user namespace"
---

## Definition

Host uid 0 is not mapped into this unprivileged user namespace; the kernel exposes an overflow uid for the unmapped owner. The application’s root-or-current-user ownership check therefore rejects the ancestor.
