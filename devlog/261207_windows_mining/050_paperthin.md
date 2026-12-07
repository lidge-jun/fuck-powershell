# paperthin coverage (261207 Windows mining)

One row per candidate commit. disposition: NEW <case> (case added this round), REF <case>
(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,
DUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.

Totals: 243 rows; REJECT 142, DUP 95, REF 2, COVERED 3, NEW 1.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 00ff3287e7 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-tutorial): add three-level learning that grades submissions |
| 01a5fddc11 | 2026-09-28 | DOCS | REJECT:docs-only | - | paperthin_01 | feat(skills): pair macrothink with multithink in place of prism |
| 01d1abc6e2 | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(skills): find middle dots and check reorders with scripts |
| 02032fcaf7 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): land by branch rules and ask before each public write |
| 02079183f5 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-release): show the notes before the commit and stop at approval |
| 05c92e8326 | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: add debloat, a reflex that compresses a bloated artifact |
| 06ad08d677 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): run the closing sip on any covered write |
| 09182abb1a | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-release): make the notes check runnable from the skill alone |
| 0a6d516df1 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(skills): leave the junction test rule to the agent guide |
| 0b762febd6 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-readme): redraft every run and add the audit gate |
| 0bb77991c6 | 2026-12-02 | DOCS | REJECT:docs-only | - | paperthin_01 | feat(re0-git): move tags onto rebuilt commits after a drop (#48) |
| 0bf9b0684e | 2026-12-02 | CODE | REJECT:test-only | - | paperthin_01 | fix(dedot): close cold-read gaps in names, modes and dots (#60) |
| 0e7f4a10d0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-git): fold a fixup into the commit it fixes (#63) |
| 1009f42a62 | 2026-12-02 | DUP | DUP | 0e7f4a10d0 | patch-id | feat(re0-git): fold a fixup into the commit it fixes |
| 11b70648cb | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-readme): hold every manifest to one keyword set and the promise |
| 13e6312117 | 2026-10-29 | CODE | REF | autocrlf-invalid-pnpm-patch #70 | coordinator | feat(re0-tutorial): compute the resume state with a script |
| 142f45053c | 2026-09-18 | CODE | COVERED | git-symlink-checkout-plain-file | paperthin_01 | feat(ssotize-local): add kernel-linked ssotize with a reverse path |
| 15b1a9fc72 | 2026-12-04 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): read a hand-resolved carry onto the release branch |
| 16a98c3090 | 2026-07-07 | DOCS | REJECT:docs-only | - | paperthin_01 | docs: normalize README language switchers |
| 17158013f7 | 2026-11-13 | CODE | REJECT:test-only | - | paperthin_01 | chore(release): ship paperthin 1.0.1 without llms-full.txt (#26) |
| 19a3173211 | 2026-10-27 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): mark each machine-checked rule and keep its reason only |
| 19ef5ba389 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-workflow): say not installed first and stop calls at a verdict |
| 1b7a96b01c | 2026-11-02 | DOCS | REJECT:docs-only | - | paperthin_01 | refactor(ssotize-local): rewrite the body around one ssotize audit |
| 1d1d6414bb | 2026-11-01 | CODE | REJECT:product-feature | - | paperthin_01 | feat(re0-upgrade): keep skills.sh installs current with a daily os job |
| 1d557a1005 | 2026-11-02 | CODE | REJECT:test-only | - | paperthin_01 | docs(readme): say what each skill does in the index alone |
| 1e7294b418 | 2026-11-01 | CODE | REJECT:test-only | - | paperthin_01 | docs(install): give each agent one self-updating install route |
| 1f6fefd133 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(dedot): upgrade the body through a blind-judged gauntlet |
| 21681a2720 | 2026-10-30 | CODE | COVERED | esm-is-main-file-url | paperthin_01 | feat(gates): fail a script entry check that compares argv as typed |
| 229e5dab5f | 2026-11-15 | DUP | DUP | 09182abb1a | patch-id | fix(re0-release): make the notes check runnable from the skill alone |
| 22eb5a86c3 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): draft from the whole range and only credit after it |
| 23187844c1 | 2026-12-04 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-readme): lead a readme with what a shipped tool shows first |
| 2447ee3dea | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(dedash): find candidate dashes with a bundled script |
| 25f8059be7 | 2026-10-27 | DUP | DUP | 19a3173211 | patch-id | docs(agents): mark each machine-checked rule and keep its reason only |
| 280003081e | 2026-07-08 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: turn the shipping and releasing checklist into a skill - add depth/ppt-release: a user-invoked orchestra |
| 2a564bcb7c | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | docs(install): join each install route into one line |
| 2ab13554e8 | 2026-12-02 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-readme): fail an agent guide larger than a host loads (#55) |
| 2ac77056f9 | 2026-10-28 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): readme serves the user and agents.md the agent |
| 2b8f5b3714 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(recap0): rename catchup to recap0 and rewrite the body |
| 2ce613c421 | 2026-10-10 | CODE | REF | esm-is-main-file-url #76 | coordinator | feat(re0-watch): re-arm a thread goal through a scripted supersede |
| 2da45b28ef | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(recap0): rename catchup to recap0 and rewrite the body (#54) |
| 2e1748c43b | 2026-10-27 | DOCS | REJECT:docs-only | - | paperthin_01 | refactor(skills): restart renamed skills' bodies from their contracts |
| 2f0bb37ed8 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(plugin): add the agent plugins manifest kiro reads at the root |
| 317b6c383f | 2026-10-27 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(skills): promote re0-readme, re0-import, re0-squash and re0-decide |
| 3359c370da | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): cut on the release branch and land the whole range |
| 33b57ab0f2 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | docs(agents): fold the upstream contributor guide into AGENTS.md |
| 33e419a871 | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-git): rebuild and verify history with a bundled script |
| 356954272f | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | refactor(readback): rename readchk to readback |
| 358cf2e035 | 2026-11-15 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-workflow): check the plan the router writes before it runs |
| 359c18bb34 | 2026-12-03 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-merge): check a hand-resolved rebase kept the base gains |
| 366f27fe28 | 2026-10-29 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(skills): name scripts by input and output in two bodies |
| 37c6d4e9ad | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-workflow): scale the closing sip and read contracts once |
| 388050281e | 2026-12-02 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-upgrade): retire re0-decide and point its job elsewhere |
| 39eb3a519e | 2026-10-27 | DUP | DUP | 317b6c383f | patch-id | feat(skills): promote re0-readme, re0-import, re0-squash and re0-decide |
| 3bc72ef747 | 2026-11-02 | CODE | REJECT:repo-specific | - | paperthin_01 | ci(ssotize-local): measure the link rungs on ubuntu, macos and windows |
| 3bfa5c1546 | 2026-11-02 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): rebuild the vendored contracts on mattpocock's wording |
| 3ccbd38836 | 2026-11-09 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(readme): open the 1.0 README with the About, builder and paper |
| 3d23573939 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-work): say what a span run without its harness gets next |
| 3dafe50bc6 | 2026-11-15 | DUP | DUP | 3359c370da | patch-id | fix(re0-release): cut on the release branch and land the whole range |
| 3e212c188b | 2026-09-28 | DOCS | REJECT:docs-only | - | paperthin_01 | chore(agents): link CLAUDE.md to AGENTS.md |
| 3e678bb85f | 2026-11-09 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(brand): render every brand image from one layout |
| 41985e5228 | 2026-06-20 | CODE | REJECT:repo-specific | - | paperthin_01 | feat: add verification skills (shower, tasting); group skills by artifact perspective |
| 4228a886bf | 2026-11-15 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-release): find the repository root and read anchors as anchors |
| 42c3968985 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-readme): fetch every llms.txt entry, one-line installs |
| 43845fef92 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | chore(release): ship paperthin 1.2.0 with verbatim revisions (#37) |
| 443829df5d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-readme): repoint each file naming a section the guide moves |
| 4451730b15 | 2026-09-28 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(install): keep one install block that hands updates to re0-upgrade |
| 483a566835 | 2026-10-27 | DUP | DUP | 2e1748c43b | patch-id | refactor(skills): restart renamed skills' bodies from their contracts |
| 485e043d82 | 2026-12-03 | CODE | REJECT:test-only | - | paperthin_01 | feat(labelchk): judge labels by the place's own vocabulary |
| 49ce299f74 | 2026-06-20 | CODE | REJECT:repo-specific | - | paperthin_01 | feat: add SSOT skills (ssotchk, ssotize) and scaffold the repo |
| 4ba222b2e7 | 2026-12-03 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): close the gaps its cold read and gauntlet found |
| 4cf320bc25 | 2026-12-02 | DUP | DUP | 0b762febd6 | patch-id | feat(re0-readme): redraft every run and add the audit gate (#56) |
| 4d140f8700 | 2026-11-15 | DUP | DUP | 06ad08d677 | patch-id | fix(re0-workflow): run the closing sip on any covered write |
| 4d3878af27 | 2026-09-18 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(skills): state the de- family boundaries in each body |
| 4e1c497630 | 2026-11-01 | DUP | DUP | 1e7294b418 | patch-id | docs(install): give each agent one self-updating install route |
| 4f7f121531 | 2026-10-30 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(re0-work): rebuild every commit made while the harness was down |
| 516015a71c | 2026-11-01 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(llms): ship llms.txt and llms-full.txt for web chats |
| 532a0eda94 | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-upgrade): classify installs and walk releases with a script |
| 53b581eb94 | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-import): check write paths and hash files with a script |
| 54f7dc738f | 2026-11-15 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-release): check release notes against one house style |
| 55f357154c | 2026-12-03 | CODE | REJECT:test-only | - | paperthin_01 | feat(deid): find a needle in a path and move the file by decision |
| 56c1569752 | 2026-11-15 | DUP | DUP | 19ef5ba389 | patch-id | fix(re0-workflow): say not installed first and stop calls at a verdict |
| 57703723b1 | 2026-12-03 | CODE | REJECT:test-only | - | paperthin_01 | fix(re0-upgrade): close the gaps its cold read and gauntlet found |
| 5aa4d1a66b | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | chore(skills): call four bundled scripts through a junction in tests |
| 5ba3590756 | 2026-10-29 | DOCS | REJECT:docs-only | - | paperthin_01 | refactor(ssotize-local): run ssotize first and keep only the link work |
| 5e027da505 | 2026-11-15 | DUP | DUP | 3d23573939 | patch-id | fix(re0-work): say what a span run without its harness gets next |
| 5e9979b908 | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-decide): render the decision page from a decisions file |
| 5f53cc38c7 | 2026-10-30 | DUP | DUP | 21681a2720 | patch-id | feat(gates): fail a script entry check that compares argv as typed |
| 60c1fa9322 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-work): close the gaps the cold read and gauntlet found |
| 65f9cd6c8a | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0): find and join hard-wrapped lines with a script |
| 699b40e4d9 | 2026-11-15 | DUP | DUP | 37c6d4e9ad | patch-id | fix(re0-workflow): scale the closing sip and read contracts once |
| 6a794b52ca | 2026-11-01 | CODE | REJECT:test-only | - | paperthin_01 | feat(deid): find one owner's leaked data and replace it by role |
| 6b23a268f5 | 2026-12-04 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-upgrade): status reports the skills the daily job holds back |
| 6c7f48962f | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | docs(readme): keep dashes only where they separate a label |
| 6d6f71a48c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): let a reviewer stand in for an unrunnable check |
| 6f2619d7bb | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-readme): fetch every llms.txt entry and keep installs one line |
| 6fa908463c | 2026-10-27 | CODE | REJECT:refactor | - | paperthin_01 | refactor(gates): run every repository rule from one node gate |
| 6fe239a8c2 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | docs(readme): clarified install and release guidance |
| 7056280555 | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-readme): ask each non-skills repo for an llms-full.txt |
| 705d6445d1 | 2026-11-08 | CODE | REJECT:test-only | - | paperthin_01 | feat(elon): check the item table and read the add-back rate |
| 70619c642b | 2026-10-29 | DUP | DUP | 532a0eda94 | patch-id | feat(re0-upgrade): classify installs and walk releases with a script |
| 726d915075 | 2026-11-01 | DUP | DUP | 6a794b52ca | patch-id | feat(deid): find one owner's leaked data and replace it by role |
| 72acd9cbcb | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): copy a re-cut's message and write nothing unapproved |
| 73e3135383 | 2026-11-15 | DUP | DUP | 0a6d516df1 | patch-id | fix(skills): leave the junction test rule to the agent guide (#30) |
| 75bceb37f2 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | chore(scripts): keep em-dashes out of skills, contracts and scripts |
| 791042c0b9 | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-upgrade): keep declined skills out of the daily job |
| 7a96008781 | 2026-10-29 | DUP | DUP | 33e419a871 | patch-id | feat(re0-git): rebuild and verify history with a bundled script |
| 7aa3dd00dd | 2026-11-15 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-release): read fenced code as code and find notes from the root |
| 7dbb82e05b | 2026-11-08 | DUP | DUP | 705d6445d1 | patch-id | feat(elon): check the item table and read the add-back rate |
| 7ece642789 | 2026-09-21 | DOCS | REJECT:docs-only | - | paperthin_01 | refactor(skills): rewrite eighteen bodies to their clean v0 |
| 7f4c7b947d | 2026-11-15 | DUP | DUP | 02032fcaf7 | patch-id | fix(re0-release): land by branch rules and ask before each public write |
| 823bbdb3ef | 2026-07-04 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix: harden the release workflow |
| 824348f32f | 2026-10-29 | CODE | COVERED | esm-is-main-file-url | paperthin_01 | feat(re0-watch): decide each wake's outcome with a script |
| 83b71aec83 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | chore(git): keep every tracked file at LF in the working tree |
| 85ec4a2efe | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): apply readback's method instead of invoking it |
| 8721f868a9 | 2026-10-29 | DUP | DUP | 01d1abc6e2 | patch-id | feat(skills): find middle dots and check reorders with scripts |
| 87406d9b43 | 2026-11-15 | DUP | DUP | 72acd9cbcb | patch-id | fix(re0-release): copy a re-cut's message and write nothing unapproved |
| 88a074b375 | 2026-11-26 | DUP | DUP | 43845fef92 | patch-id | chore(release): ship paperthin 1.2.0 with verbatim revisions (#37) |
| 88bc7fac32 | 2026-09-28 | DUP | DUP | 4451730b15 | patch-id | feat(install): keep one install block that hands updates to re0-upgrade |
| 8b04e90826 | 2026-12-03 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): keep local state in the dev worktree |
| 8cee42ff70 | 2026-09-28 | CODE | REJECT:test-only | - | paperthin_01 | chore(scripts): retire the link and list helpers |
| 8d058854a8 | 2026-07-15 | CODE | REJECT:repo-specific | - | paperthin_01 | feat: add five new skills and rename ppt- to re0- |
| 8d833a083d | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(dedot): add the middle-dot enumeration reflex |
| 8f074ffb2b | 2026-10-30 | DUP | DUP | 4f7f121531 | patch-id | docs(re0-work): rebuild every commit made while the harness was down |
| 8faee5a4fb | 2026-11-09 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(install): trim the install block and lead every list with Codex |
| 92444d949d | 2026-09-25 | CODE | REJECT:test-only | - | paperthin_01 | fix(scripts): skip gitignored files in the skill reference check |
| 924ac52e6e | 2026-10-25 | DOCS | REJECT:docs-only | - | paperthin_01 | feat(re0-work): scope a restart per layer and take over a live system |
| 927f64b28c | 2026-11-02 | DUP | DUP | 3bc72ef747 | patch-id | ci(ssotize-local): measure the link rungs on ubuntu, macos and windows |
| 938c67613f | 2026-11-15 | DUP | DUP | 54f7dc738f | patch-id | feat(re0-release): check release notes against one house style |
| 93e242814a | 2026-12-04 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): read a hand-resolved rebase and range each note claim |
| 9400af1a42 | 2026-11-02 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-readme): audit grouped and status tables |
| 9439eed6e8 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(multithink): add read-only aggregation of independent views |
| 9452f6c3da | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(multithink): pack and verify round-0 segments with a script |
| 96a17bbf3e | 2026-09-25 | DUP | DUP | 92444d949d | patch-id | fix(scripts): skip gitignored files in the skill reference check |
| 981742aabb | 2026-09-18 | DUP | DUP | 356954272f | patch-id | refactor(readback): rename readchk to readback |
| 986321c19a | 2026-12-04 | DOCS | REJECT:docs-only | - | paperthin_01 | feat(re0-release): lift the cap of three releases a day |
| 9a6ea5a54b | 2026-12-03 | CODE | REJECT:test-only | - | paperthin_01 | fix(re0-git): give every ref move a check that can fail |
| 9b3529024e | 2026-09-18 | DUP | DUP | 8d833a083d | patch-id | feat(dedot): add the middle-dot enumeration reflex |
| 9bec598328 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-work): keep a span that ran without its harness and pass over it |
| 9cb552f11c | 2026-07-10 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(autobahn): harden the carve against shared-state leakage and disputed calls |
| 9d1e60e4a0 | 2026-11-09 | DUP | DUP | 3e678bb85f | patch-id | feat(brand): render every brand image from one layout |
| 9d3994a6f5 | 2026-11-09 | DUP | DUP | 8faee5a4fb | patch-id | docs(install): trim the install block and lead every list with Codex |
| 9d5c8f8461 | 2026-09-21 | DUP | DUP | 83b71aec83 | patch-id | chore(git): keep every tracked file at LF in the working tree |
| 9ee682dfc8 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): aim history reads, mark unverified steps |
| 9f039c6464 | 2026-11-02 | CODE | REJECT:test-only | - | paperthin_01 | fix(re0-upgrade): read the latest release from the github.com redirect |
| a0e0365c51 | 2026-12-02 | DUP | DUP | 388050281e | patch-id | feat(re0-upgrade): retire re0-decide and point its job elsewhere (#61) |
| a2e136635a | 2026-10-29 | DUP | DUP | 6c7f48962f | patch-id | docs(readme): keep dashes only where they separate a label |
| a4c43f70b4 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: add re0-plan, a cycle-planning skill paired with re0-release |
| a574b7a385 | 2026-12-02 | DUP | DUP | 0bf9b0684e | patch-id | fix(dedot): close cold-read gaps in names, modes and dots |
| a5b23c4059 | 2026-11-13 | DUP | DUP | 17158013f7 | patch-id | chore(release): ship paperthin 1.0.1 without llms-full.txt (#26) |
| a6a186282e | 2026-09-23 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(dedot): propose spacing for visual label rows |
| a80b5a2a2f | 2026-11-01 | DUP | DUP | 1d1d6414bb | patch-id | feat(re0-upgrade): keep skills.sh installs current with a daily os job |
| a858d4ecdd | 2026-10-27 | DUP | DUP | 6fa908463c | patch-id | refactor(gates): run every repository rule from one node gate |
| a88ae476a5 | 2026-10-29 | DUP | DUP | 13e6312117 | patch-id | feat(re0-tutorial): compute the resume state with a script |
| a9ca3f2aad | 2026-11-02 | DUP | DUP | 1b7a96b01c | patch-id | refactor(ssotize-local): rewrite the body around one ssotize audit |
| ab8480d9a9 | 2026-11-02 | DUP | DUP | 9f039c6464 | patch-id | fix(re0-upgrade): read the latest release from the github.com redirect |
| ac9b8bbddc | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): re-cut only the tag, and verify a tag before any push |
| acfdd1af4c | 2026-11-15 | DUP | DUP | ac9b8bbddc | patch-id | fix(re0-release): re-cut only the tag, and verify a tag before any push |
| ae03c7376c | 2026-11-09 | DOCS | REJECT:docs-only | - | paperthin_01 | docs(agents): open the agent guide with its owners and cut it to rules |
| ae94b70e74 | 2026-07-05 | CODE | REJECT:repo-specific | - | paperthin_01 | feat: add the autobahn and dedash skills |
| b081d3d0a4 | 2026-09-18 | DUP | DUP | 00ff3287e7 | patch-id | feat(re0-tutorial): add three-level learning that grades submissions |
| b0edba8d7f | 2026-10-10 | DUP | DUP | 2ce613c421 | patch-id | feat(re0-watch): re-arm a thread goal through a scripted supersede |
| b11b5f5546 | 2026-11-13 | CODE | REJECT:repo-specific | - | paperthin_01 | chore(release): ship paperthin 1.0.2 with the OpenAI directory ZIP (#28) |
| b3049749df | 2026-11-02 | CODE | REJECT:repo-specific | - | paperthin_01 | ci(schedule-e2e): run the daily job under each OS scheduler |
| b445549d08 | 2026-11-01 | DUP | DUP | 516015a71c | patch-id | feat(llms): ship llms.txt and llms-full.txt for web chats |
| b4da8bf915 | 2026-09-28 | DUP | DUP | 8cee42ff70 | patch-id | chore(scripts): retire the link and list helpers |
| b4fb47d1c4 | 2026-12-02 | DUP | DUP | 2da45b28ef | patch-id | feat(recap0): rename catchup to recap0 and rewrite the body |
| b52518c319 | 2026-11-15 | DUP | DUP | 85ec4a2efe | patch-id | fix(re0-workflow): apply readback's method instead of invoking it |
| b7762a0c19 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): drop the later routing rules and fix four plan checks |
| b80fc9dee6 | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(re0-style): list a change's excluded files with a script |
| b82b2c2a8b | 2026-09-23 | DUP | DUP | a6a186282e | patch-id | fix(dedot): propose spacing for visual label rows |
| ba9ae6ee63 | 2026-07-07 | DOCS | REJECT:docs-only | - | paperthin_01 | feat: add localized READMEs |
| bb32e364f2 | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-workflow): give the report as a merged plan and state rules once |
| bbf96820fe | 2026-07-08 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix: correct ppt-upgrade and consolidate release docs - call the real GitHub REST endpoint for the optional st |
| bc20df00c7 | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-work): close the gaps its reread and the loop review found |
| bd7aba9893 | 2026-09-28 | DUP | DUP | 33b57ab0f2 | patch-id | docs(agents): fold the upstream contributor guide into AGENTS.md |
| bf73226043 | 2026-11-15 | DUP | DUP | 22eb5a86c3 | patch-id | fix(re0-release): draft from the whole range and only credit after it |
| c139b7ae8b | 2026-11-15 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-workflow): state each rule once and keep readback fileless |
| c2ee8762b1 | 2026-11-13 | DUP | DUP | b11b5f5546 | patch-id | chore(release): ship paperthin 1.0.2 with the OpenAI directory ZIP (#28) |
| c317d468d2 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-decide): preserve revisions and show conflicting choices (#36) |
| c43af8bce3 | 2026-11-15 | DUP | DUP | c139b7ae8b | patch-id | fix(re0-workflow): state each rule once and keep readback fileless |
| c446380a8a | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(skills): land pull requests by a fast-forward of their numbered head |
| c515a56375 | 2026-07-06 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: run autobahn's safe scope in a fresh subagent |
| c5e6fcc26d | 2026-10-25 | DUP | DUP | 924ac52e6e | patch-id | feat(re0-work): scope a restart per layer and take over a live system |
| c5ea8348e3 | 2026-10-29 | DUP | DUP | 366f27fe28 | patch-id | docs(skills): name scripts by input and output in two bodies |
| c5ef418195 | 2026-11-02 | DUP | DUP | 1d557a1005 | patch-id | docs(readme): say what each skill does in the index alone |
| c683bc96fc | 2026-10-29 | DUP | DUP | 65f9cd6c8a | patch-id | feat(re0): find and join hard-wrapped lines with a script |
| c6ccc8bf51 | 2026-11-02 | DUP | DUP | b3049749df | patch-id | ci(schedule-e2e): run the daily job under each OS scheduler |
| c73214277d | 2026-12-04 | DOCS | REJECT:docs-only | - | paperthin_01 | feat(re0-release): lifted the cap of three releases a day |
| c734c00dd3 | 2026-09-18 | DUP | DUP | 9439eed6e8 | patch-id | feat(multithink): add read-only aggregation of independent views |
| c8b28706b6 | 2026-09-18 | DUP | DUP | 142f45053c | patch-id | feat(ssotize-local): add kernel-linked ssotize with a reverse path |
| ca32a85077 | 2026-11-15 | DUP | DUP | c446380a8a | patch-id | fix(skills): land pull requests by a fast-forward of their numbered head |
| ca5045c58b | 2026-11-02 | DUP | DUP | 2a564bcb7c | patch-id | docs(install): join each install route into one line |
| ca55ada9ba | 2026-10-29 | DUP | DUP | 824348f32f | patch-id | feat(re0-watch): decide each wake's outcome with a script |
| cb7a8fb323 | 2026-11-15 | DUP | DUP | b7762a0c19 | patch-id | fix(re0-workflow): drop the later routing rules and fix four plan checks |
| cc5608668e | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: rebrand to PaperThin and tighten the skills to the canon |
| cd16a6527d | 2026-10-29 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(dedash): label each dash by slot and replace only in-sentence ones |
| cd23450433 | 2026-11-15 | DUP | DUP | 4228a886bf | patch-id | fix(re0-release): find the repository root and read anchors as anchors |
| cd813cf85c | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat: add re0-git and rework the README + authoring guide |
| cdeb8b1922 | 2026-12-04 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): hold each note claim to its line and rerun late review |
| d03674c0a8 | 2026-10-29 | DUP | DUP | 5e9979b908 | patch-id | feat(re0-decide): render the decision page from a decisions file |
| d19f5dce66 | 2026-10-29 | CODE | REJECT:test-only | - | paperthin_01 | feat(skills): add demock for fakes on the real code path |
| d1ccac7be9 | 2026-11-15 | DUP | DUP | 02079183f5 | patch-id | fix(re0-release): show the notes before the commit and stop at approval |
| d1e15f9138 | 2026-12-03 | CODE | REJECT:test-only | - | paperthin_01 | feat(labelchk): judge an item's labels by the place's own vocabulary |
| d49a477d67 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix: re-cut a broken tag instead of rolling the version forward (#22) |
| d4ced4491b | 2026-10-29 | DUP | DUP | 53b581eb94 | patch-id | feat(re0-import): check write paths and hash files with a script |
| d52687c939 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix(re0-workflow): pipe checks through node, read commits from git |
| d84ad1bf39 | 2026-10-29 | DUP | DUP | cd16a6527d | patch-id | feat(dedash): label each dash by slot and replace only in-sentence ones |
| daf975091b | 2026-10-29 | DUP | DUP | 5aa4d1a66b | patch-id | chore(skills): call four bundled scripts through a junction in tests |
| db1ffb038f | 2026-12-03 | CODE | NEW | git-symlink-checkout-plain-file #68 | coordinator | fix(re0-readme): close the gaps its reread found |
| db6e6778f3 | 2026-10-29 | DUP | DUP | b80fc9dee6 | patch-id | feat(re0-style): list a change's excluded files with a script |
| dcf2a8329e | 2026-11-15 | DUP | DUP | 358cf2e035 | patch-id | feat(re0-workflow): check the plan the router writes before it runs |
| df62bcbf7c | 2026-09-21 | DUP | DUP | 7ece642789 | patch-id | refactor(skills): rewrite eighteen bodies to their clean v0 |
| e03028b47c | 2026-09-28 | DUP | DUP | 3e212c188b | patch-id | chore(agents): link CLAUDE.md to AGENTS.md |
| e08e41874f | 2026-11-23 | DUP | DUP | c317d468d2 | patch-id | feat(re0-decide): preserve revisions and show conflicting choices |
| e0e4d03680 | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | chore(re0-readme): give the readme fixtures a made-up product |
| e15af90080 | 2026-12-03 | DOCS | REJECT:docs-only | - | paperthin_01 | fix(re0-release): close the gaps its cold read and gauntlet found |
| e161188a73 | 2026-11-02 | DUP | DUP | 3bfa5c1546 | patch-id | docs(agents): rebuild the vendored contracts on mattpocock's wording |
| e2f7b699e9 | 2026-10-29 | DUP | DUP | 5ba3590756 | patch-id | refactor(ssotize-local): run ssotize first and keep only the link work |
| e334dc3180 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | fix: share contributor guidance through AGENTS.md |
| e3b6a74ba9 | 2026-09-28 | DUP | DUP | 75bceb37f2 | patch-id | chore(scripts): keep em-dashes out of skills, contracts and scripts |
| e4f8d8fdc6 | 2026-10-29 | DUP | DUP | d19f5dce66 | patch-id | feat(skills): add demock for fakes on the real code path |
| e5e11134ea | 2026-11-09 | DUP | DUP | ae03c7376c | patch-id | docs(agents): open the agent guide with its owners and cut it to rules |
| e7212a9ca0 | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | fix(re0-work): close the gaps its second reread found |
| e7be4148c1 | 2026-11-15 | DUP | DUP | 7aa3dd00dd | patch-id | fix(re0-release): read fenced code as code and find notes from the root |
| e7eb717e89 | 2026-10-28 | DUP | DUP | 2ac77056f9 | patch-id | docs(agents): readme serves the user and agents.md the agent |
| e8233cdaf6 | 2026-11-01 | DUP | DUP | 1f6fefd133 | patch-id | feat(dedot): upgrade the body through a blind-judged gauntlet |
| e8ca88473f | 2026-10-29 | DUP | DUP | 2447ee3dea | patch-id | feat(dedash): find candidate dashes with a bundled script |
| ea3f3e424c | 2026-12-03 | CODE | REJECT:repo-specific | - | paperthin_01 | feat(re0-work): account for every old record in a checked ledger |
| eb420974cd | 2026-12-02 | DUP | DUP | 0bb77991c6 | patch-id | feat(re0-git): move tags onto rebuilt commits after a drop |
| ec73fc32fb | 2026-12-02 | DUP | DUP | 2ab13554e8 | patch-id | feat(re0-readme): fail an agent guide larger than a host loads |
| edec167096 | 2026-09-18 | DUP | DUP | 4d3878af27 | patch-id | docs(skills): state the de- family boundaries in each body |
| f04420e353 | 2026-11-02 | DUP | DUP | 9400af1a42 | patch-id | feat(re0-readme): audit grouped and status tables |
| f1e4b4c886 | 2026-11-09 | DUP | DUP | 3ccbd38836 | patch-id | feat(readme): open the 1.0 README with the About, builder and paper |
| f257588bb0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-readme): redraft from the repository every run and add the gate |
| f3f847a9fe | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(cursor): declare the nested skill roster |
| f4092a108f | 2026-11-15 | DUP | DUP | bb32e364f2 | patch-id | fix(re0-workflow): give the report as a merged plan and state rules once |
| f47d8f5c61 | 2026-11-15 | DUP | DUP | 9bec598328 | patch-id | fix(re0-work): keep a span that ran without its harness and pass over it |
| fb011d54cd | 2026-10-29 | DUP | DUP | 9452f6c3da | patch-id | feat(multithink): pack and verify round-0 segments with a script |
| fccafd5835 | 2026-12-01 | DUP | DUP | f3f847a9fe | patch-id | feat(cursor): declare the nested skill roster |
| fe973d8275 | 2026-10-01 | DUP | DUP | d49a477d67 | patch-id | fix: re-cut a broken tag instead of rolling the version forward |
| fea79d6e48 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | paperthin_01 | feat(re0-git): split a commit and plan a rewrite's ref moves |
| ff89ee8323 | 2026-12-04 | CODE | REJECT:test-only | - | paperthin_01 | fix(skills): say when to use a skill in its first 150 characters |
| ffc815eee8 | 2026-09-28 | DUP | DUP | 01a5fddc11 | patch-id | feat(skills): pair macrothink with multithink in place of prism |

## paperthin pull requests and issues

Every PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #37 | MERGED | SEE 88a074b375 | DUP 43845fef92 | merge commit | chore(release): ship paperthin 1.2.0 with verbatim revisions |
| pr #30 | MERGED | SEE 73e3135383 | DUP 0a6d516df1 | merge commit | fix(skills): leave the junction test rule to the agent guide |
