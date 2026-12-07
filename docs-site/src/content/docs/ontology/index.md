---
title: Landmine Ontology
description: The failure graph behind the archive.
---

Every case is annotated with typed edges — what it affects, what it invokes,
which mechanism causes it, what error it manifests as, and which workarounds are
safe or tempting-but-unsafe. The graph powers the [fp lookup engine](/fuck-powershell/skill/).

| type | count |
|---|---|
| Command | 43 |
| Environment | 6 |
| ErrorSignature | 65 |
| Mechanism | 181 |
| Runtime | 5 |
| Shell | 3 |
| Workaround | 195 |
| Case | 222 |

Total: 720 nodes, 1461 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
