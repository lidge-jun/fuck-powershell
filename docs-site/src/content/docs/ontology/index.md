---
title: Landmine Ontology
description: The failure graph behind the archive.
---

Every case is annotated with typed edges — what it affects, what it invokes,
which mechanism causes it, what error it manifests as, and which workarounds are
safe or tempting-but-unsafe. The graph powers the [fp lookup engine](/fuck-powershell/skill/).

| type | count |
|---|---|
| Command | 39 |
| Environment | 4 |
| ErrorSignature | 35 |
| Mechanism | 83 |
| Runtime | 4 |
| Shell | 3 |
| Workaround | 133 |
| Case | 117 |

Total: 418 nodes, 881 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
