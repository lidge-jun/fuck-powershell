# Coverage — 2026-12-07 Windows mining round

Every candidate commit and every Windows-titled pull request or issue in the owner's repositories has a
recorded disposition. The row-level guarantee comes from the ledger builders: \`build-ledger.mjs\` writes one
row per inventory SHA and \`gh-ledger.mjs\` one row per listed PR/issue, and both exit non-zero on any missing,
TBD or unverified NEW row. \`bun scripts/check-coverage.mjs <repo> 261207_windows_mining\` is a weaker
cross-check (every inventory SHA appears somewhere in its ledger; it does not parse dispositions); it passes
for all five sources.

Snapshot: the mirrors were cloned on 2026-12-07 between 08:05 and 08:20 UTC. Commits pushed later are outside
the inventory; the one Windows-titled PR merged after the snapshot (opencodex #9400, a squash of the O3 wave
branch whose commits are in the ledger) points at those branch rows.

## How candidates were selected

[inventory.sh](inventory.sh) walks every ref except `refs/pull/*` (all branches, tags and rescue/archive
refs; goat's GOAT 1 `dev` and `goat2` included). Windows-only tokens (win32, windows, powershell, pwsh,
cmd.exe, ComSpec, PATHEXT, CRLF, UTF-16, code page, chcp, MAX_PATH, long path, taskkill, Job Object,
CREATE_NO_WINDOW, DETACHED_PROCESS, windowsHide, verbatim, schtasks, Task Scheduler, WinSW, ConPTY, conhost,
wslpath, msys, mingw, git-bash, icacls, USERPROFILE, APPDATA, LOCALAPPDATA, Defender, SmartScreen,
Zone.Identifier, HKCU, where.exe, npm.cmd, cross-spawn, node-pty, EINVAL, EBUSY, EPERM, ERROR_ACCESS_DENIED,
sharing violation, junction, .ps1/.cmd/.bat, cfg(windows), CVE-2024-27980, CVE-2024-24576) are matched in
subject, body and diff content; generic tokens (HOME, symlink, BOM, shim, registry, UAC, elevation, EACCES,
ENOENT, backslash, drive letter, WSL, ACL...) in subject and body only, because in diffs they match nearly
every commit; plus Windows-ish file paths. [gh-listing.sh](gh-listing.sh) pages through every PR and issue
and keeps Windows titles or windows labels. [packets.mjs](packets.mjs) collapses rebased and cherry-picked
copies by patch-id (DUP rows name the kept commit).

| source | reachable commits | candidates | DUP | analyst packets | PRs/issues listed |
|---|---|---|---|---|---|
| goat-si/goat | 26150 | 5229 | 198 | 5029 | 207 |
| lidge-jun/opencodex | 15693 | 5115 | 50 | 5064 | 627 |
| lidge-ai/ima2-gen | 3617 | 587 | 3 | 584 | 20 |
| LilMGenius/show-me-the-env (incl. win-hooks history) | 1064 | 597 | 28 | 569 | 1 |
| LilMGenius/paperthin | 771 | 243 | 95 | 148 | 2 |
| LilMGenius/opencodex, fork-only | — | 1 | — | — | 0 (no PRs, issues off) |
| LilMGenius/ima2-gen, fork-only | — | 1 | — | — | 0 (no PRs, issues off) |

## Ledgers

| source | ledger | commit dispositions | PR/issue dispositions |
|---|---|---|---|
| goat-si/goat | [010_goat.md](010_goat.md) | NEW 51, REF 46, COVERED 95, COVERED-NOT-CITED 9, REJECT 4830, DUP 198 | SEE 112, COVERED 25, REJECT 70 |
| lidge-jun/opencodex | [020_opencodex.md](020_opencodex.md) | NEW 43, REF 52, COVERED 113, COVERED-NOT-CITED 29, REJECT 4828, DUP 50 | SEE 345, NEW 5, COVERED 67, REJECT 210 |
| lidge-ai/ima2-gen | [030_ima2-gen.md](030_ima2-gen.md) | NEW 2, REF 18, COVERED 16, COVERED-NOT-CITED 8, REJECT 540, DUP 3 | SEE 17, COVERED 2, REJECT 1 |
| LilMGenius/show-me-the-env | [040_show-me-the-env.md](040_show-me-the-env.md) | NEW 12, REF 8, COVERED 9, COVERED-NOT-CITED 2, REJECT 538, DUP 28 | REJECT 1 |
| LilMGenius/paperthin | [050_paperthin.md](050_paperthin.md) | NEW 1, REF 2, COVERED 3, REJECT 142, DUP 95 | SEE 2 |

Fork-only commits (unreachable from upstream after patch-id matching):

| fork | sha | disposition | note |
|---|---|---|---|
| LilMGenius/opencodex | 9a002c74b3 | REJECT:no-windows-mechanism | screenshot of a role-change history page |
| LilMGenius/ima2-gen | 9a74570eb4 | NEW scheduled-task-battery-defaults #66 | Task Scheduler logon service: battery conditions and the 72 h ExecutionTimeLimit |

Vocabulary: NEW <case> #PR (a case added this round), REF <case> #PR (commit appended to that case's refs),
COVERED <case> (the case owns the mechanism and already cites it well), COVERED-NOT-CITED <case> (proposed as
a citation, dropped by the citation check: the commit does not show that case's mechanism), REJECT:<reason>
(no Windows mechanism, repo-specific, refactor, docs-only, test-only, release-ci, ui-only, product-feature),
DUP <sha> (same patch-id), SEE <sha> (a PR whose merge commit carries the decision).

## Verification passes

- 33 commit-analyst lanes, 26 goat lanes and 3 PR/issue lanes (GPT-6.1 Terra, xhigh) wrote one row per packet.
- NEW proposals were clustered by mechanism (about 110 commits into 95 clusters) and drafted one cluster per
  task; the coordinator read every draft against its diff and merged duplicates. Dropped after verification:
  show-me-the-env 2cadda6 (killed ssh.exe exit 0), opencodex b57c062 (Bun isolated-worker panic), goat
  b1bbfe1 (detached shim stdio), opencodex PR 9002 / issue 9001 (Bun fetch regression), and the ima2-gen fork
  commit 9a74570 from the XML-encoding cluster (it lands in scheduled-task-battery-defaults instead). Twenty
  proposals folded into existing cases or other drafts.
- Every github citation in every new or touched case was checked against the mirrors: commit exists, file
  exists at that SHA, cited lines inside the file.
- REJECT audit: 530 REJECT rows whose subject read like a Windows fix got an independent second verdict:
  484 confirmed, 46 changed (new cases, citations or COVERED).
- Citation check: 163 proposed REF rows re-verified: 99 kept, 8 retargeted, 56 dropped.
- One GPT-6.1 Terra review per PR (round 2 by the same reviewer where round 1 failed); every P0/P1 fixed
  before merge, every PR merged only on green CI with `--match-head-commit`.

## Pull requests

| PR | squash | content |
|---|---|---|
| #65 | 71dd7c6 | 8 process and signal cases (117 -> 125) |
| #66 | 5dff506 | 8 Task Scheduler, service and registry cases (125 -> 133) |
| #67 | 45ab637 | 7 PowerShell, cmd, WSH and winget cases (133 -> 140) |
| #68 | 5252f54 | 10 path and filesystem cases (140 -> 150) |
| #69 | f4a5158 | 11 permission, file-API and environment cases (150 -> 161) |
| #70 | bcec944 | 6 encoding cases (161 -> 167) |
| #71 | e07ac57 | 8 MSYS, Git Bash and WSL cases (167 -> 175) |
| #72 | bc45a98 | 11 process, console and runtime cases (175 -> 186) |
| #73 | 7647615 | 10 ConPTY, pipe and socket cases (186 -> 196) |
| #74 | 43ca9fc | 7 Windows OpenSSH, Git SSH and Explorer cases (196 -> 203) |
| #75 | 851efee | 4 cases from PR/issue mining (203 -> 207) |
| #76 | d8af3ab | 108 verified citations on 41 existing cases, 3 fold paragraphs, 2 dead URLs removed |

90 new cases (117 -> 207); 42 existing cases gained citations or paragraphs.

NOT RUN: the cases' Repro sketches on Windows (every new case is `repro: historical` with a Verification note).

