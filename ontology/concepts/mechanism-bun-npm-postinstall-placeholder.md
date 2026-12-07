---
id: mechanism-bun-npm-postinstall-placeholder
type: Mechanism
label: "Bun npm postinstall placeholder"
---

## Definition

The Bun npm package initially contains a small executable placeholder that its postinstall replaces with the runtime. A concurrent launcher can see the path before the runtime is ready, or the placeholder can persist when scripts do not run.
