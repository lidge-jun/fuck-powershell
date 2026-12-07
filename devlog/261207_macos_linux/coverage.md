# Coverage — 2026-12-07 macOS and Linux mining round

Every candidate commit and every macOS/Linux-titled pull request or issue in the owner's repositories has a
recorded disposition. The row-level guarantee comes from [build_ledgers.py](build_ledgers.py): one row per
inventory SHA and one per listed PR/issue; it exits 1 on any missing or unresolved row, and every NEW or REF
row is resolved by [resolve.py](resolve.py) against the landed case files. `bun scripts/check-coverage.mjs
<repo> 261207_macos_linux` is a weaker cross-check (every inventory SHA appears in its ledger); it passes
for all five sources.

Snapshot: the mirrors were cloned on 2026-12-07 at 09:23 UTC. Commits pushed later are outside the inventory.

## Sources

| source | reachable commits | candidates | DUP | analyst packets | PRs/issues listed |
|---|---|---|---|---|---|
| goat-si/goat (all branches incl. GOAT 1 dev) | 26190 | 4227 | 149 | 4076 | 415 |
| lidge-jun/opencodex | 15863 | 3231 | 28 | 3203 | 502 |
| lidge-ai/ima2-gen | 3618 | 320 | 3 | 317 | 19 |
| LilMGenius/show-me-the-env | 1066 | 207 | 10 | 197 | 0 |
| LilMGenius/paperthin | 772 | 62 | 26 | 36 | 1 |

Forks: the upstream mirrors carry the LilMGenius fork branches, so fork commits went through the same
inventory. Fetching the forks again (LilMGenius/opencodex: 3 branches, LilMGenius/ima2-gen: 2) found no
commit outside upstream. The two fork commits from the Windows round are already reachable upstream:
ima2-gen 9a74570eb4 (a Windows Task Scheduler change, REJECT in [130_ima2-gen.md](130_ima2-gen.md)) and
opencodex 9a002c74b3 (a screenshot, no macOS/Linux token, not a candidate). The forks list no
macOS/Linux-titled PRs or issues; show-me-the-env lists none either.

## Ledgers

| source | ledger | commit dispositions | PR/issue dispositions |
|---|---|---|---|
| goat-si/goat | [110_goat.md](110_goat.md) | REJECT 3865, DUP 149, COVERED 85, NEW 54, REF 45, COVERED-NOT-CITED 29 | REJECT 245, SEE 130, NEW 24, REF 8, COVERED-NOT-CITED 7, COVERED 1 |
| lidge-jun/opencodex | [120_opencodex.md](120_opencodex.md) | REJECT 3090, COVERED-NOT-CITED 57, DUP 28, REF 21, COVERED 18, NEW 17 | REJECT 291, SEE 174, NEW 19, REF 13, COVERED-NOT-CITED 5 |
| lidge-ai/ima2-gen | [130_ima2-gen.md](130_ima2-gen.md) | REJECT 302, COVERED-NOT-CITED 10, DUP 3, REF 3, COVERED 1, NEW 1 | REJECT 11, SEE 8 |
| LilMGenius/show-me-the-env | [140_show-me-the-env.md](140_show-me-the-env.md) | REJECT 185, DUP 10, COVERED-NOT-CITED 4, NEW 3, REF 3, COVERED 2 | - |
| LilMGenius/paperthin | [150_paperthin.md](150_paperthin.md) | REJECT 32, DUP 26, NEW 2, COVERED-NOT-CITED 1, REF 1 | REJECT 1 |

Vocabulary: NEW <case> #PR (a case added this round), REF <case> #PR (a commit, PR or issue cited on that
case), COVERED <case> (the case owns the mechanism; this row is not cited), COVERED-NOT-CITED <case>
(proposed as a citation, dropped because it does not show that mechanism), REJECT:<reason>, DUP <sha> (same
patch-id), SEE <sha> (a PR whose merge commit carries the decision).
