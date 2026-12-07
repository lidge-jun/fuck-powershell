# LilMGenius/paperthin coverage (261207 macOS/Linux mining)

One row per candidate commit, then one row per macOS/Linux-titled pull request or issue.
Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),
COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,
dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge
commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row
was resolved by the coordinator against the final case files).

Commit totals: 62 rows; REJECT 32, DUP 26, NEW 2, COVERED-NOT-CITED 1, REF 1.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 142f45053c | 2026-09-18 | CODE | REJECT:inferred without observed platform evidence | hardlink-replacing-save-breaks-identity | coordinator | feat(ssotize-local): add kernel-linked ssotize with a reverse path |
| 17158013f7 | 2026-11-13 | CODE | REJECT:release-ci | Release packaging. | LilMGenius_paperthin_01 | chore(release): ship paperthin 1.0.1 without llms-full.txt (#26) |
| 1b7a96b01c | 2026-11-02 | DOCS | REJECT:refactor | Rewrites existing audit guidance. | LilMGenius_paperthin_01 | refactor(ssotize-local): rewrite the body around one ssotize audit |
| 1d1d6414bb | 2026-11-01 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | feat(re0-upgrade): keep skills.sh installs current with a daily os job |
| 1e7294b418 | 2026-11-01 | CODE | REJECT:docs-only | Install instructions. | LilMGenius_paperthin_01 | docs(install): give each agent one self-updating install route |
| 23187844c1 | 2026-12-04 | CODE | REJECT:repo-specific | README fixtures. | LilMGenius_paperthin_01 | feat(re0-readme): lead a readme with what a shipped tool shows first |
| 26348b4386 | 2026-10-28 | DOCS | REJECT:refactor | Rewording. | LilMGenius_paperthin_01 | docs(skills): name what five rewritten bodies left implicit |
| 26913ab2af | 2026-09-18 | CODE | REJECT:product-feature | Repository restart procedure. | LilMGenius_paperthin_01 | feat(re0-work): add the archive-then-restart repository procedure |
| 2a564bcb7c | 2026-11-02 | CODE | REJECT:docs-only | Install instructions. | LilMGenius_paperthin_01 | docs(install): join each install route into one line |
| 2ce613c421 | 2026-10-10 | CODE | REJECT:product-feature | Goal orchestration. | LilMGenius_paperthin_01 | feat(re0-watch): re-arm a thread goal through a scripted supersede |
| 2e1748c43b | 2026-10-27 | DOCS | REJECT:refactor | Rewrites existing guidance. | LilMGenius_paperthin_01 | refactor(skills): restart renamed skills' bodies from their contracts |
| 33b57ab0f2 | 2026-09-28 | CODE | REJECT:docs-only | Contributor guide. | LilMGenius_paperthin_01 | docs(agents): fold the upstream contributor guide into AGENTS.md |
| 35d171aaff | 2026-12-03 | CODE | REJECT:repo-specific | Label checks. | LilMGenius_paperthin_01 | fix(labelchk): close the gaps its cold read and gauntlet found |
| 366f27fe28 | 2026-10-29 | DOCS | REJECT:docs-only | Clarifies script inputs. | LilMGenius_paperthin_01 | docs(skills): name scripts by input and output in two bodies |
| 3bc72ef747 | 2026-11-02 | CODE | NEW container-root-without-mount-capability #87 |  | coordinator | ci(ssotize-local): measure the link rungs on ubuntu, macos and windows |
| 3bfa5c1546 | 2026-11-02 | DOCS | REJECT:docs-only | Contributor wording. | LilMGenius_paperthin_01 | docs(agents): rebuild the vendored contracts on mattpocock's wording |
| 3e212c188b | 2026-09-28 | DOCS | REJECT:repo-specific | Repository symlink. | LilMGenius_paperthin_01 | chore(agents): link CLAUDE.md to AGENTS.md |
| 3e678bb85f | 2026-11-09 | CODE | REJECT:no-platform-mechanism | Platform browser path. | LilMGenius_paperthin_01 | feat(brand): render every brand image from one layout |
| 4451730b15 | 2026-09-28 | CODE | REJECT:repo-specific | Install block. | LilMGenius_paperthin_01 | feat(install): keep one install block that hands updates to re0-upgrade |
| 483a566835 | 2026-10-27 | DUP | DUP | 2e1748c43b | patch-id | refactor(skills): restart renamed skills' bodies from their contracts |
| 4b8bf9adec | 2026-07-15 | CODE | REJECT:repo-specific | Skill reference checker. | LilMGenius_paperthin_01 | feat(check-skill-refs): catch skill-name typos and orphans |
| 4e1c497630 | 2026-11-01 | DUP | DUP | 1e7294b418 | patch-id | docs(install): give each agent one self-updating install route |
| 50704c42d2 | 2026-11-02 | CODE | NEW xdg-config-home-overrides-home #81 |  | coordinator | fix(re0-upgrade): keep the wiring test off the runner's own config home |
| 516015a71c | 2026-11-01 | CODE | REJECT:product-feature | Catalog artifacts. | LilMGenius_paperthin_01 | feat(llms): ship llms.txt and llms-full.txt for web chats |
| 57703723b1 | 2026-12-03 | CODE | REJECT:repo-specific | Upgrade behavior. | LilMGenius_paperthin_01 | fix(re0-upgrade): close the gaps its cold read and gauntlet found |
| 6902ded713 | 2026-11-08 | CODE | REJECT:product-feature | Commitment review skill. | LilMGenius_paperthin_01 | feat(elon): question running commitments against the goal they serve |
| 6b23a268f5 | 2026-12-04 | CODE | REJECT:repo-specific | Job status reporting. | LilMGenius_paperthin_01 | fix(re0-upgrade): status reports the skills the daily job holds back |
| 705d6445d1 | 2026-11-08 | CODE | REJECT:product-feature | Ledger checks. | LilMGenius_paperthin_01 | feat(elon): check the item table and read the add-back rate |
| 791042c0b9 | 2026-12-03 | CODE | REJECT:repo-specific | Job selection. | LilMGenius_paperthin_01 | fix(re0-upgrade): keep declined skills out of the daily job |
| 7dbb82e05b | 2026-11-08 | DUP | DUP | 705d6445d1 | patch-id | feat(elon): check the item table and read the add-back rate |
| 7f798739df | 2026-11-08 | DUP | DUP | 6902ded713 | patch-id | feat(elon): question running commitments against the goal they serve |
| 804632c77f | 2026-10-25 | CODE | REJECT:product-feature | Restart handoff. | LilMGenius_paperthin_01 | feat(re0-work): check restart messages and hand over a prepared branch |
| 85c8011967 | 2026-10-25 | DUP | DUP | 804632c77f | patch-id | feat(re0-work): check restart messages and hand over a prepared branch |
| 88bc7fac32 | 2026-09-28 | DUP | DUP | 4451730b15 | patch-id | feat(install): keep one install block that hands updates to re0-upgrade |
| 8faee5a4fb | 2026-11-09 | DOCS | REJECT:docs-only | Install wording. | LilMGenius_paperthin_01 | docs(install): trim the install block and lead every list with Codex |
| 927f64b28c | 2026-11-02 | DUP | DUP | 3bc72ef747 | patch-id | ci(ssotize-local): measure the link rungs on ubuntu, macos and windows |
| 9400af1a42 | 2026-11-02 | CODE | REJECT:repo-specific | README fixtures. | LilMGenius_paperthin_01 | feat(re0-readme): audit grouped and status tables |
| 9d1e60e4a0 | 2026-11-09 | DUP | DUP | 3e678bb85f | patch-id | feat(brand): render every brand image from one layout |
| 9d3994a6f5 | 2026-11-09 | DUP | DUP | 8faee5a4fb | patch-id | docs(install): trim the install block and lead every list with Codex |
| 9f039c6464 | 2026-11-02 | CODE | REJECT:no-platform-mechanism | API 403 is not attributed to macOS. | LilMGenius_paperthin_01 | fix(re0-upgrade): read the latest release from the github.com redirect |
| a5b23c4059 | 2026-11-13 | DUP | DUP | 17158013f7 | patch-id | chore(release): ship paperthin 1.0.1 without llms-full.txt (#26) |
| a80b5a2a2f | 2026-11-01 | DUP | DUP | 1d1d6414bb | patch-id | feat(re0-upgrade): keep skills.sh installs current with a daily os job |
| a9ca3f2aad | 2026-11-02 | DUP | DUP | 1b7a96b01c | patch-id | refactor(ssotize-local): rewrite the body around one ssotize audit |
| ab8480d9a9 | 2026-11-02 | DUP | DUP | 9f039c6464 | patch-id | fix(re0-upgrade): read the latest release from the github.com redirect |
| b0edba8d7f | 2026-10-10 | DUP | DUP | 2ce613c421 | patch-id | feat(re0-watch): re-arm a thread goal through a scripted supersede |
| b3049749df | 2026-11-02 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | ci(schedule-e2e): run the daily job under each OS scheduler |
| b4429d1ccc | 2026-11-02 | DUP | DUP | 50704c42d2 | patch-id | fix(re0-upgrade): keep the wiring test off the runner's own config home |
| b445549d08 | 2026-11-01 | DUP | DUP | 516015a71c | patch-id | feat(llms): ship llms.txt and llms-full.txt for web chats |
| bb615fbf39 | 2026-09-18 | DUP | DUP | 26913ab2af | patch-id | feat(re0-work): add the archive-then-restart repository procedure |
| bd7aba9893 | 2026-09-28 | DUP | DUP | 33b57ab0f2 | patch-id | docs(agents): fold the upstream contributor guide into AGENTS.md |
| c5ea8348e3 | 2026-10-29 | DUP | DUP | 366f27fe28 | patch-id | docs(skills): name scripts by input and output in two bodies |
| c6ccc8bf51 | 2026-11-02 | DUP | DUP | b3049749df | patch-id | ci(schedule-e2e): run the daily job under each OS scheduler |
| c8b28706b6 | 2026-09-18 | DUP | DUP | 142f45053c | patch-id | feat(ssotize-local): add kernel-linked ssotize with a reverse path |
| ca5045c58b | 2026-11-02 | DUP | DUP | 2a564bcb7c | patch-id | docs(install): join each install route into one line |
| db1ffb038f | 2026-12-03 | CODE | REJECT:repo-specific | README auditing. | LilMGenius_paperthin_01 | fix(re0-readme): close the gaps its reread found |
| e03028b47c | 2026-09-28 | DUP | DUP | 3e212c188b | patch-id | chore(agents): link CLAUDE.md to AGENTS.md |
| e0e4d03680 | 2026-12-03 | CODE | REJECT:repo-specific | Fixture rename. | LilMGenius_paperthin_01 | chore(re0-readme): give the readme fixtures a made-up product |
| e161188a73 | 2026-11-02 | DUP | DUP | 3bfa5c1546 | patch-id | docs(agents): rebuild the vendored contracts on mattpocock's wording |
| e7212a9ca0 | 2026-12-03 | CODE | REJECT:inferred without observed platform evidence | case-insensitive-path-bypasses-string-check | coordinator | fix(re0-work): close the gaps its second reread found |
| ed8df4ee80 | 2026-10-28 | DUP | DUP | 26348b4386 | patch-id | docs(skills): name what five rewritten bodies left implicit |
| f04420e353 | 2026-11-02 | DUP | DUP | 9400af1a42 | patch-id | feat(re0-readme): audit grouped and status tables |
| ff89ee8323 | 2026-12-04 | CODE | REJECT:repo-specific | Skill description wording. | LilMGenius_paperthin_01 | fix(skills): say when to use a skill in its first 150 characters |

## Pull requests and issues

Totals: 1 rows; REJECT 1.

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #75 | MERGED | REJECT:no-platform-mechanism | Refuses to scan non-UTF-8 content rather than silently misreporting it; no macOS/Linux-specific mechanism iden | gh_LilMGenius_paperthin_00 | fix(dedot): refuse non-UTF-8 files, answer in the asker's language |
