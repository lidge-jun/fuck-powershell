---
title: Landmine Ontology
description: The failure graph behind the archive.
---

Every case is annotated with typed edges — what it affects, what it invokes,
which mechanism causes it, what error it manifests as, and which workarounds are
safe or tempting-but-unsafe. The graph powers the [fp lookup engine](/fuck-powershell/skill/).

| type | count |
|---|---|
| Command | 40 |
| Environment | 4 |
| ErrorSignature | 45 |
| Mechanism | 122 |
| Runtime | 4 |
| Shell | 3 |
| Workaround | 159 |
| Case | 161 |

Total: 538 nodes, 1145 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
