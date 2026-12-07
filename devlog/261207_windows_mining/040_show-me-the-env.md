# show-me-the-env coverage (261207 Windows mining)

One row per candidate commit. disposition: NEW <case> (case added this round), REF <case>
(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,
DUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.

Totals: 597 rows; COVERED 9, REJECT 538, NEW 12, REF 8, DUP 28, COVERED-NOT-CITED 2.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 006716a3e1 | 2026-08-19 | CODE | COVERED | bash-on-path-may-be-wsl | smte_01 | fix: reject a PATH bash that cannot read Windows paths |
| 00f58aaea5 | 2026-05-31 | CODE | COVERED | windowsapps-python3-stub-needs-probe | smte_01 | feat: detect and heal broken interpreter-path wrappers and Microsoft Store python3 stubs |
| 0177e2d607 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(grok-build): lifecycle support lacked explicit boundaries |
| 02db325ad1 | 2026-11-04 | CODE | NEW | powershell-direct-no-interactive-desktop #67 | coordinator | fix(qa): the Windows measurement opened windows outside a desktop |
| 02fd17b49a | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(win-hooks): run patch from a dependency-free plugin cache |
| 030d66a8e6 | 2026-12-07 | CODE | REJECT:refactor | - | smte_01 | refactor(lists): keepRunning integration lived in the list registry |
| 036d752f01 | 2026-11-30 | CODE | REJECT:docs-only | - | smte_01 | fix(docs): Codex truncates the root instructions |
| 03b4a97808 | 2026-11-06 | CODE | REJECT:test-only | - | smte_01 | test(qa): the guest secrets restore never read the guest keyring |
| 03be358db0 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-09 |
| 043480c468 | 2026-12-04 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | test(cleanup): three suites failed on Windows when a temp exe was busy |
| 045e874e62 | 2026-11-04 | DOCS | REJECT:docs-only | - | smte_01 | docs(install): the native route named no installer or Linux prerequisite |
| 05361c8944 | 2026-11-27 | DOCS | REJECT:docs-only | - | smte_01 | docs(verify): checked worktrees beyond their git registration |
| 066f15c330 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(load): an installer of the same load wrote over restored settings |
| 0753d7cd0e | 2026-12-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(queue): describe runner session permissions |
| 0851690a3c | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(qa): importing the migration case needed gh on the machine |
| 088c9dcc54 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): inspect the authenticated GPT relay before dispatch |
| 09cfca3e48 | 2026-11-12 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.62.35 |
| 09f69dd8ec | 2026-11-06 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(runtime): a deadline on a loaded Windows machine let the tree grow |
| 09f8bbb24d | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_01 | fix(restore): refuse unsafe user task registration |
| 0a26f06f1c | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(runtime): macOS deadline checks counted zombies as alive |
| 0a28723235 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): ordinary work runs on Sol at high |
| 0acda785d6 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(openclaw): service ownership lacked lifecycle verification |
| 0b3f4ec5f6 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(lazycodex): augmentation ownership was implicit |
| 0be564a1ed | 2026-08-31 | CODE | REJECT:refactor | - | smte_01 | refactor: dispatch every hook through node instead of searching for bash |
| 0c011a05c6 | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(parity): the machine's tasks and launcher still ran from vibeghost |
| 0c0171153d | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(cpa): run the service launcher with a synthetic executable |
| 0c5b2b8e85 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): an empty model list in the config held every GPT unit |
| 0c9acf027c | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(claude-code): copied Node binaries failed to launch |
| 0ce51611ff | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(follow): the local-edit defect was never planted on Linux |
| 0d46797413 | 2026-12-04 | CODE | REJECT:test-only | - | smte_01 | test(machines): the firewall serve test gave a cold runner 15 s |
| 0d5dafd25d | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.27.2 |
| 0d93e4f0ed | 2026-12-02 | CODE | REJECT:product-feature | - | smte_01 | feat(machines): runner skill folders follow the sources every hour |
| 0dacbcd78f | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(download): a large file on a slow link was cut off mid-transfer |
| 0e1a328f8f | 2026-04-15 | CODE | REJECT:repo-specific | - | smte_01 | feat: detect and auto-repair bare interpreter commands in settings.json hooks |
| 0ebde31ef4 | 2026-12-06 | DUP | DUP | c1d7f15c29 | patch-id | fix(lists): a removed entry's launcher stops restarting its program |
| 0f532441b4 | 2026-08-20 | CODE | REJECT:refactor | - | smte_01 | refactor: keep one file for the patch surface, since a skill is a superset of a command |
| 0fc39467d4 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(windows-terminal): Windows Terminal settings had no owner |
| 10a6ab2564 | 2026-11-03 | CODE | REJECT:test-only | - | smte_01 | test(qa): scenario receipts could not prove their execution |
| 1138477b33 | 2026-11-22 | CODE | REJECT:product-feature | - | smte_01 | feat(verify): the live check never looked at the global agent contract |
| 11a12f4fa4 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.42.0 |
| 1381fc609e | 2026-11-04 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.60.2 |
| 13846954de | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-36 |
| 14492dd3e0 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | chore(topology): retiring the interim repo had no gated path |
| 1466c06f00 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(cli): load results hid the commands an install ran |
| 1477408d15 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(hermes): a timed-out WSL probe read as hermes absent |
| 147cb9f45a | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(follow): profile adoption implicitly trusted future changes |
| 173d4b6baf | 2026-11-22 | CODE | REJECT:product-feature | - | smte_01 | feat(verify): fail Live when a global npm command lost its shim |
| 1858ca77f3 | 2026-11-03 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(path): an 8.3 temp path hid the intended command on Windows CI |
| 186f8d45a2 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(qa): the F4 scope audit had no script to run |
| 1905064393 | 2026-11-22 | CODE | REJECT:product-feature | - | smte_01 | feat(maintain): a profile can hold a global npm package on one major |
| 193085e505 | 2026-12-07 | DUP | DUP | 0c9acf027c | patch-id | test(claude-code): copied Node binaries failed to launch |
| 19fd0fc357 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-24 |
| 1afbf83ec0 | 2026-11-06 | CODE | REF | session-path-stale #76 | coordinator | fix(lists): a manager started from a stale PATH found no git |
| 1b47c1fc6d | 2026-11-03 | CODE | REJECT:test-only | - | smte_01 | test(cli): save and load had no clean-guest proof |
| 1c88e22fd3 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(runtime): the tree test read a killed zombie grandchild as alive |
| 1cb869a028 | 2026-12-02 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(platform): an 8.3 temp path on Windows read as another home |
| 1cfbbb0d2c | 2026-11-04 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.53.1 |
| 1d0b728833 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_01 | fix(names): checked tracked paths against the shared retired names |
| 1d1a34a4ec | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(kiro): the founder's Kiro had no adapter to reproduce it |
| 1dd2993424 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.44.0 |
| 1df276953c | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(lists): a broken winget manifest upstream read as a failed install |
| 1ecdf16b32 | 2026-08-20 | CODE | REJECT:docs-only | - | smte_01 | docs: say each of these things once, in fewer words |
| 1eef724b72 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.21.2 |
| 1f44f2e2aa | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(install): a new terminal did not find agenv after install.ps1 |
| 2139e1b8c6 | 2026-08-31 | CODE | REJECT:refactor | - | smte_01 | refactor: call the thing a hook, since it is no longer a wrapper script |
| 214265b5b0 | 2026-12-02 | CODE | REF | ps-quoted-path-is-expression #76 | coordinator | feat(codex): user hooks opening with a quoted path failed in PowerShell |
| 219be6bab5 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(lifecycle): a failed offers check read as an unavailable version |
| 230963f1a5 | 2026-12-01 | CODE | REJECT:product-feature | - | smte_01 | feat(maintain): bun's global tree is updated and trusted beside npm |
| 231d83e36e | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(opencodex): a shim the launcher could not read left no evidence |
| 241bb2ad3d | 2026-11-30 | CODE | REJECT:repo-specific | - | smte_01 | fix(run): read the test totals in a receipt from either report format |
| 24352f9cb5 | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(migration): parity with the personal repository was unmeasured |
| 243cd7f8af | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(qa): desktop-shell live pushed its candidate to a drive root |
| 24e76cda78 | 2026-11-03 | CODE | REJECT:product-feature | - | smte_01 | feat(prerequisites): empty-machine dependencies were assumed |
| 25246b398a | 2026-12-07 | CODE | REJECT:refactor | - | smte_01 | refactor(lists): separate the keep-running list handler |
| 252ee908a7 | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(hermes): hermes-wsl had no run inside a real WSL2 distribution |
| 25847f397d | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(load): a new PC imported no signing key before Git for Windows |
| 26290b52df | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(launcher): CPA source checks missed broken config paths |
| 265eacd8bd | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_01 | fix(names): the repository kept retired names in a contract of its own |
| 26f454e883 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(run): grant runner commands only when a unit names them |
| 270ec7f630 | 2026-11-16 | CODE | REJECT:repo-specific | - | smte_01 | fix(bootstrap): stop deriving ~/.re0, which paperthin no longer ships |
| 277e6b02b9 | 2026-11-05 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.62.6 |
| 279b7a9a9a | 2026-12-07 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.105.8 |
| 27c312cbd0 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(load): agenv load and save left every manifest list to bootstrap |
| 27dcf616df | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(run): resume a session after a Windows fail-fast exit |
| 2885b151dd | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-15 |
| 28d85c7059 | 2026-12-05 | CODE | REJECT:product-feature | - | smte_01 | feat(load): restore profile-owned Windows logon tasks |
| 2911c3d531 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_01 | fix(install): engine checks missed unlinked checkouts |
| 2988284eeb | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.20.1 |
| 29a43d0321 | 2026-11-30 | CODE | REJECT:docs-only | - | smte_01 | docs(openness): write the machine docs and older comments for a stranger |
| 29ab4be762 | 2026-03-17 | CODE | REJECT:refactor | - | smte_01 | refactor: rewrite scanner and patcher from Python to pure bash |
| 29bc62f1e8 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(lists): remote Codex plugins failed on a PC not yet signed in |
| 29d4b70db8 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(maintain): fail on a global command another install answers first |
| 2a0256204a | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(lifecycle): npm 11's npm.cmd was read as an unknown batch shim |
| 2a0a37a8d2 | 2026-11-27 | CODE | REJECT:product-feature | - | smte_01 | feat(launchers): a Desktop table of CPA account limits and tickets |
| 2a73141aa3 | 2026-12-03 | DOCS | REJECT:docs-only | - | smte_01 | docs(win-hooks): nothing compared the 37 win-hooks cases with this repo |
| 2a7d16625d | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_01 | fix(packaging): private profile data lacked a release boundary |
| 2a9037b343 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-06 |
| 2b8deee348 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): use an interim 8 GiB session disk reserve |
| 2c991a4212 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-33 |
| 2cadda62a2 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | killed ssh.exe exit 0 not explained by Windows; Node reports code null + signal | coordinator | fix(lab): a guest command the watchdog killed read as exit 0 |
| 2cc03e6547 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(qa): desktop-ui's missing tool was installed on Ubuntu runners |
| 2cffb2468e | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(qa): the plan's F3 guest journeys had no cases |
| 2d0cbeb4f8 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(lists): a new PC never held both npm packages that ship pyright |
| 2d46ab8dd0 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(scripts): the CPA launcher came from a profile that never saves it |
| 2d96107a4f | 2026-11-09 | CODE | NEW | sandbox-home-does-not-isolate-registry #69 | coordinator | fix(load): a sandboxed run wrote the real user PATH and environment |
| 2eca5484b8 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(lazycodex): a profile routed through opencodex could not load Codex |
| 2f5ff49324 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(claude): installation routes lacked verified lifecycle support |
| 2fa2a445be | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.51.4 |
| 2fef44478f | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_01 | fix(maintain): a bun tree with nothing left to trust failed npm updates |
| 301a7baf97 | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(qa): journey-update could only update from the parent commit |
| 3059b0e2fd | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(aside): the release the founder runs had no pinned installer |
| 30cdcb6dc2 | 2026-08-31 | CODE | REJECT:refactor | - | smte_01 | refactor: replace generated wrapper scripts with one descriptor per patched hook |
| 30e3d02dae | 2026-12-07 | DUP | DUP | 25246b398a | patch-id | refactor(lists): separate the keep-running list handler |
| 30f4b0b2a1 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-26 |
| 30fd9f42ce | 2026-12-05 | CODE | REJECT:docs-only | - | smte_01 | docs(lists): state what the launcher measurement showed |
| 315dce058d | 2026-12-04 | CODE | REJECT:test-only | - | smte_01 | test(machines): the fake background child ended before it was seen |
| 323e1ef9d4 | 2026-12-07 | DUP | DUP | 088c9dcc54 | patch-id | fix(queue): inspect the authenticated GPT relay before dispatch |
| 32a54b60e9 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(qa): the F1 compliance audit had no report to run |
| 32ac4af881 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(follow): an update overwrote a setting the person had changed |
| 32e718b459 | 2026-11-30 | CODE | REJECT:refactor | - | smte_01 | refactor(openness): drop the interim repository name from five files |
| 3370bbd47d | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_01 | fix(restore): protect fresh launch task from sandbox homes |
| 3429e17f19 | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): a unit could start on the leader machine |
| 3492da3ed9 | 2026-11-21 | CODE | REJECT:product-feature | - | smte_01 | feat(verify): fail Live when headless shells start at normal priority |
| 34b7c6e21b | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(contract): the platform table claimed a macOS CI run |
| 36382a9d8d | 2026-12-06 | CODE | REJECT:product-feature | - | smte_01 | feat(verify): judge codex app authorization from injected responses |
| 379634129d | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.11.0 |
| 37a1320fd1 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-21 |
| 37cc88f287 | 2026-12-06 | CODE | REJECT:product-feature | - | smte_01 | feat(lists): keep the profile's background programs running |
| 37e717abbd | 2026-07-21 | CODE | REJECT:refactor | - | smte_01 | refactor: single-source the version via package.json and sync-version |
| 382b5b5d14 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(win-hooks): stop orphaned scheduled watcher processes |
| 38e3efc411 | 2026-12-02 | CODE | REJECT:product-feature | - | smte_01 | feat(machines): agenv run --queue starts queued sessions on runners |
| 3929195cb3 | 2026-11-04 | CODE | NEW | rust-msvc-runtime-missing #72 | coordinator | fix(architecture): Rust prototypes needed a runtime clean Windows lacks |
| 39bfd84782 | 2026-11-30 | CODE | REJECT:test-only | - | smte_01 | test(run): hold a receipt to the key paths of the hand-made wrapper |
| 39c95edad7 | 2026-12-05 | DOCS | REJECT:docs-only | - | smte_01 | docs(machines): check power before an overnight run |
| 39f84e3e27 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-34 |
| 3a15ba6da0 | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(qa): F2 had no leak-canary case to run |
| 3a2530bbf8 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.41.9 |
| 3a58301adb | 2026-08-20 | CODE | REJECT:product-feature | - | smte_01 | feat: collapse status and fix into one /win-hooks:patch |
| 3af23367dc | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(parity): a clean guest restored the profile with its signing key |
| 3af51eaf50 | 2026-11-22 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Stops holders of executables to permit npm replacement,  | coordinator | fix(maintain): a held binary stopped every global npm update |
| 3b1c3e1ae6 | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(snapshot): temp aliases hid the canonical profile root |
| 3b57942c6c | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(adapters): an npm shim for a native program read as ambiguous |
| 3c2c6df2f6 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(adapters): Windows app detection failed where no PowerShell exists |
| 3cb845a95c | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(skills): a stale or detached skill source passed verify |
| 3cbca1aac2 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): dispatch missed captures already on origin/main |
| 3d543e770e | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(test): the snapshot and prerequisites tests hung or misread on CI |
| 3e7a5ee2ac | 2026-08-19 | CODE | REJECT:repo-specific | - | smte_01 | perf: make the per-prompt guard free and stop rescanning install trees |
| 3ed1b12770 | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_01 | fix(support): cited commit ids pointed at history the rewrite replaced |
| 40bc8a70c6 | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(win-hooks): the show-me-the-env plugin described only win-hooks |
| 40f967724f | 2026-08-19 | DOCS | REJECT:docs-only | - | smte_01 | docs: let the README paragraphs wrap themselves |
| 416c8742ff | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(migration): the personal environment was still versioned by hand |
| 41765f16de | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-23 |
| 41d42a66e6 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_01 | fix(verify): an expired app connection passed the Codex app check |
| 421593ab25 | 2026-11-04 | CODE | REJECT:ui-only | - | smte_01 | feat(ui): the local window had no loopback contract |
| 4242450cda | 2026-11-04 | CODE | REJECT:docs-only | - | smte_01 | docs(support): the PC window had no support cells or install line |
| 42a210ee84 | 2026-12-01 | CODE | REJECT:release-ci | - | smte_01 | chore(release): ship win-hooks 1.15.3 restoring other plugins' roots |
| 42ad64dfd7 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(run): pre-approve ordinary Bash in write sessions |
| 431b0ca919 | 2026-11-30 | CODE | REJECT:refactor | - | smte_01 | refactor(openness): lower the baseline, take the registry as a setting |
| 4429afa1ac | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(run): a second routes keeper or queue watcher exits at start |
| 4499dac8bc | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(claude): a native install left claude off PATH on Windows |
| 44bff59f31 | 2026-12-07 | CODE | REJECT:docs-only | - | smte_01 | fix(docs): the install and approval guidance overstated behavior |
| 44ca843caa | 2026-11-27 | CODE | REJECT:repo-specific | - | smte_01 | fix(maintenance): skipped native binaries during hourly shim repair |
| 44e2cd8621 | 2026-12-06 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.103.0 |
| 44ee492289 | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_01 | fix(release): release notes copied addresses and home folders verbatim |
| 453c227058 | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(maintain): verify CPA Apply retains the previous release |
| 4552f7e9b6 | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(parity): nothing compared the interim repository with agenv |
| 4564e74d9c | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_01 | fix(install): link the agenv command from a checkout |
| 457b66bb13 | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_01 | fix(restore): check the task root for temporary paths |
| 45f774b116 | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_01 | docs(roadmap): the list rows were measured against bootstrap.ps1 only |
| 461c610a4e | 2026-11-04 | CODE | REJECT:ui-only | - | smte_01 | feat(desktop): application readiness lacked separate evidence |
| 4621cfe534 | 2026-12-06 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.104.0 |
| 4637928293 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-29 |
| 471fd2783b | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(lists): a kept-running program that exits is started again |
| 474eb754c4 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(profiles): reusable environments lacked a safe public recipe |
| 479c75b26d | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): limit automatic handoffs on a confirmed empty week |
| 47bc20d1ff | 2026-11-04 | CODE | REJECT:release-ci | - | smte_01 | ci(qa): the PC window case was not in the qa loop |
| 47bfb641b7 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-17 |
| 48d6479b94 | 2026-08-19 | CODE | REJECT:docs-only | - | smte_01 | docs: give the engineering notes one home |
| 492d52de87 | 2026-12-07 | CODE | REJECT:release-ci | - | smte_01 | ci(qa): run omitted scenarios that need no guest or operator |
| 497a0b1084 | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-08 |
| 49a35fe79f | 2026-11-05 | CODE | REJECT:product-feature | - | smte_01 | feat(adapters): rhwp had no adapter or support row |
| 4a485ee1b6 | 2026-11-19 | CODE | REJECT:product-feature | - | smte_01 | feat(codex): an open session's hooks failed once another Codex upgraded |
| 4ae0190e6f | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(launcher): the CPA launcher fixture failed under short TEMP paths |
| 4afd44827e | 2026-12-02 | CODE | REJECT:product-feature | - | smte_01 | feat(verify): a retired name could come back with no check failing |
| 4b47416042 | 2026-11-04 | CODE | NEW | scheduled-task-battery-defaults #66 | coordinator | fix(migration): the guest runner never started on battery power |
| 4cc1678546 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): bound runner SSH and divert work during outages |
| 4d3ec074ce | 2026-08-20 | CODE | REJECT:test-only | - | smte_01 | test: hold the fixture plugins as data instead of a second language |
| 4db3c1280f | 2026-12-03 | CODE | REJECT:test-only | - | smte_01 | test(win-hooks): no test here proved CASE-13 |
| 4de1762e08 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_01 | fix(queue): ordinary work runs on Sol at high |
| 4e05dd8d47 | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(save): a profile made before an adapter existed could not take it |
| 4e0cd112c4 | 2026-11-06 | CODE | NEW | winget-already-installed-nonzero #67 | coordinator | fix(lists): winget packages that were there read as failed installs |
| 4ed3c3fd02 | 2026-12-06 | CODE | REJECT:product-feature | - | smte_01 | feat(win-hooks): recover deleted plugin roots outside Codex |
| 4fc3ac7622 | 2026-11-05 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.62.16 |
| 4fc562aeaf | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | perf(environment): the parallel default had no measured decision |
| 500d0df0ac | 2026-11-04 | CODE | REJECT:test-only | - | smte_01 | test(qa): a journey capture showed the guest but not what agenv did |
| 5052cf0f79 | 2026-07-09 | CODE | REJECT:test-only | - | smte_01 | test: add a synthetic-fixture pipeline suite |
| 517e78f6de | 2026-11-04 | CODE | REJECT:ui-only | - | smte_01 | feat(ui): catalog profiles could only be adopted from a terminal |
| 51a5ed2202 | 2026-12-07 | CODE | REJECT:test-only | - | smte_01 | test(maintain): CPA rollback files lacked an upgrade check |
| 52a94b71fd | 2026-11-04 | CODE | REJECT:product-feature | - | smte_01 | feat(profiles): kiro, Windows Terminal and WSL settings had no owner |
| 53584f9685 | 2026-09-01 | DOCS | REJECT:docs-only | - | smte_01 | docs: let a release say what it changed, and the README say what win-hooks repairs |
| 53692ff956 | 2026-12-03 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.93.2 |
| 5383c242b0 | 2026-08-30 | DOCS | REJECT:docs-only | - | smte_01 | docs: state each release and reload rule once, where it belongs |
| 53f8169458 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_01 | fix(lifecycle): a failed detection or offer read as absent or unpinnable |
| 53f8cd6384 | 2026-12-04 | CODE | REJECT:release-ci | - | smte_01 | chore(release): v0.97.0 |
| 5458dc1a97 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(queue): choose the cheapest permitted route by work kind |
| 54eeb58031 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lab): live verification had no host but the founder's machine |
| 54f43842bd | 2026-11-30 | CODE | REJECT:product-feature | - | smte_02 | feat(run): run a command at your commit on another machine |
| 5548d7fdf5 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): a busy restore left a partial plugin cache tree |
| 55994583fa | 2026-12-06 | CODE | NEW | git-bash-text-mode-hides-crlf #70 | coordinator | ci(commits): the commit checks trailed repokit's copies |
| 55b822f990 | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): one session could end every session on its runner |
| 55f6d678d8 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): a session root above the installed version stayed gone |
| 5630c0ddd9 | 2026-11-03 | CODE | REJECT:refactor | - | smte_02 | refactor(runtime): application and profile roots were coupled |
| 5709ff1c75 | 2026-08-19 | DOCS | REJECT:docs-only | - | smte_02 | docs: lead the README with the install, and give every release one shape |
| 570d8a9408 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(gemini): Gemini CLI and its settings had no adapter |
| 574bd75912 | 2026-12-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.93.0 |
| 57619a3664 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | feat(plugin): win-hooks shipped as a second plugin beside agenv |
| 5794a03277 | 2026-08-31 | CODE | REJECT:docs-only | - | smte_02 | docs: describe the line-ending rule by what still executes hook scripts |
| 58abae09ef | 2026-11-04 | CODE | REJECT:test-only | - | smte_02 | test(qa): the shipped binary's journeys had no end-to-end surface check |
| 59349805e6 | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_02 | docs(parity): proofs predated the agenv CLI rows they backed |
| 5996db6df6 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): carry a private skill to a runner as a signed bundle |
| 59a66b8cc3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): read a machine's specification and keep its register row |
| 59dceb0ce1 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lifecycle): owned installs and person-only steps had no route |
| 5a08930c84 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): keepRunning refuses product task names |
| 5a2f251333 | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_02 | fix(restore): guard task removal to the own home |
| 5a79f0a542 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(adapters): shim script paths kept backslashes off Windows |
| 5b39c0b983 | 2026-12-01 | DOCS | REJECT:docs-only | - | smte_02 | docs(cases): CASE-35's limit still sent a removed root to a restart |
| 5bf53a0a68 | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_02 | feat(win-hooks)!: the plugin still installed under the name win-hooks |
| 5c292f05b1 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): reject results that name another unit |
| 5c3205dd8c | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_02 | feat(win-hooks): a terminal repair needed the old win-hooks package |
| 5da6238a74 | 2026-11-04 | CODE | REF | known-folder-empty-not-error #76 | coordinator | fix(adapters): PowerShell probes wrote a module cache into the caller |
| 5dc783c915 | 2026-11-06 | CODE | REJECT:test-only | - | smte_02 | test(lists): most list managers and connectors had no load or save test |
| 5dd0211bfd | 2026-11-06 | CODE | REJECT:test-only | - | smte_02 | test(lists): the Git for Windows gpg test planned as win32 on Linux |
| 5eb614989e | 2026-12-07 | CODE | REJECT:release-ci | - | smte_02 | ci(macos): a weekly macOS run turned main red with nothing to check it |
| 5f41726ef0 | 2026-11-04 | CODE | REJECT:release-ci | - | smte_02 | ci(qa): macOS runs spent 10x minutes on every push |
| 5f9a4d94ce | 2026-12-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.91.2 |
| 60abfb47c3 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): keep retired roots while sessions can still use them |
| 6151bfcb51 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(load): an app rewriting its settings layout made every load redo it |
| 6164bbe312 | 2026-06-20 | CODE | REJECT:docs-only | - | smte_02 | docs: slim and realign the case catalog, README, and diagnostics |
| 617b1886c9 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(recovery): interrupted changes lacked bounded recovery evidence |
| 632c5a8b37 | 2026-08-31 | CODE | REJECT:repo-specific | - | smte_02 | fix: require the dispatcher to be current, not merely present (CASE-27) |
| 634c54f416 | 2026-11-30 | DOCS | REJECT:docs-only | - | smte_02 | fix(release): a release removed the root that open sessions still ran |
| 64b3ff5d28 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-03 |
| 6522956ca5 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-16 |
| 66505eb362 | 2026-11-04 | CODE | REJECT:test-only | - | smte_02 | test(lazycodex): the git-path test failed wherever git sat in /usr/bin |
| 66d8fb9bb0 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): restore emptied plugin roots after updates |
| 673174d058 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): a PATH entry under the home was never found to apply |
| 67fc778cb3 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(qa): load and skill-links cases failed on other runners' paths |
| 682c39c537 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lab): cases could not copy a file into a guest |
| 6884a85afc | 2026-12-07 | CODE | REJECT:test-only | - | smte_02 | test(runner): taskkill coverage assumed Windows on macOS |
| 68b56d457e | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lifecycle): a tool could not run after another without requiring it |
| 6948c55a1b | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(codex): runtime readiness was conflated with installation |
| 6966595888 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(adapters): a Windows probe path threw on the Linux runner |
| 69723375bd | 2026-11-30 | CODE | REJECT:repo-specific | - | smte_02 | fix(heal): an upgrade removed the root open sessions ran, patch said ok |
| 69b25cf854 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(queue): spread Claude launches across weekly reset days |
| 69ccc143a6 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(path): persisted Windows commands were not launch-verified |
| 6a0e32bb17 | 2026-11-22 | CODE | REJECT:test-only | - | smte_02 | test(cli): the interrupt test's load inherited an ignored Ctrl+C |
| 6a25743fb3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lists): keep the profile's background programs running |
| 6aadd73164 | 2026-12-04 | CODE | REJECT:release-ci | - | smte_02 | ci(qa): the hosted Windows leg was cancelled while it was still passing |
| 6c2941b2d9 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): Codex refused the junctions a restored root held |
| 6c2d43ea5c | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.43.0 |
| 6d41d225d7 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(path): two comments spelled a profile path the verify gate rejects |
| 6ddd88898b | 2026-11-04 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(claude): Windows runners' 8.3 temp paths hid the native route |
| 6e17466a6e | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(profiles): a support upgrade made the shipped catalog fail |
| 6e2cc61e45 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(save): key stores and identity records could enter a snapshot |
| 6e90e4ed9d | 2026-12-01 | CODE | REJECT:repo-specific | - | smte_02 | fix(cli-proxy-api): restart a release the home pointer just moved past |
| 6f532ce3dd | 2026-12-04 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.96.3 |
| 6f9dae4e3f | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(release): a candidate could not carry the PC window |
| 6fb6c740e7 | 2026-11-04 | CODE | REJECT:docs-only | - | smte_02 | docs(product): adoption claims lacked release evidence |
| 705e61da9d | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): an entry its own service takes over drops its agenv task |
| 70f90fb225 | 2026-11-04 | CODE | REF | session-path-stale #76 | coordinator | fix(lazycodex): a clean Windows load could not clone the marketplace |
| 719e815e1e | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(lab): the lab had no clean Linux guest to restore and run |
| 72d180e242 | 2026-12-07 | DUP | DUP | 6884a85afc | patch-id | test(runner): taskkill coverage assumed Windows on macOS |
| 72ee3e13e0 | 2026-12-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.91.1 |
| 7364293865 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(scripts): bootstrap, snapshot and verify read only one key layout |
| 74be250f37 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-37 |
| 75065d093f | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | smte_02 | ci: run the test suites on a Windows runner |
| 7606bd17e4 | 2026-12-06 | DUP | DUP | 66d8fb9bb0 | patch-id | fix(win-hooks): restore emptied plugin roots after updates |
| 775ae11207 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | smte_02 | chore(scripts): two scripts nothing ran stayed in the tree |
| 77d4c4ead4 | 2026-11-04 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Retries reading a busy Chrome port file, not unlinking a | coordinator | fix(qa): desktop-ui hung the Windows runner after a busy port file |
| 7811b91a17 | 2026-03-16 | CODE | REJECT:docs-only | - | smte_02 | docs: update README slogan to Win-ux |
| 7846d41757 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): retried unstable bundle captures |
| 788d3f5345 | 2026-08-19 | CODE | REJECT:release-ci | - | smte_02 | release: win-hooks 1.11.0 |
| 78e97f0220 | 2026-11-04 | CODE | REJECT:docs-only | - | smte_02 | docs(support): the PC window passed its clean-guest runs |
| 7a177a3453 | 2026-12-04 | CODE | REJECT:test-only | - | smte_02 | test(adapters): the PowerShell stand-in crashed on a real cache file |
| 7c175ce8c8 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(lifecycle): npm 11 ran its prefix helper instead of npm |
| 7ccc5f9249 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(aside): the Aside CLI and its settings had no adapter |
| 7cfbb32ffe | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(proxy): cli-proxy-api asked for permissions plans cannot carry |
| 7d5aea4ab1 | 2026-12-07 | DUP | DUP | 3cbca1aac2 | patch-id | fix(queue): dispatch missed captures already on origin/main |
| 7d6236a368 | 2026-11-04 | CODE | NEW | encodedcommand-clixml-stderr-pipe #67 | coordinator | fix(platform): PowerShell probe progress hung agenv under PowerShell 5 |
| 7e10a99939 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(vscode): editor installation lacked command verification |
| 7e875d295b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): detach the setup server and its firewall rule |
| 7f2f6abbb0 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(save): duplicate tool pins were not refused |
| 7f6de01c66 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(save): a dangling link in the data root was replaced by a file |
| 80478e78d1 | 2026-03-28 | CODE | COVERED | config-string-eats-windows-path | smte_02 | feat: auto-fix backslash paths in settings.json hook commands |
| 8088c2f962 | 2026-11-20 | CODE | REJECT:repo-specific | - | smte_02 | fix(skill-twins): by-area and project-linked skills were missed |
| 80e70c087c | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(desktop): agenv had no PC window of its own |
| 81959a352a | 2026-08-19 | CODE | REJECT:test-only | - | smte_02 | test: derive coverage from the CASE list instead of trusting a number in prose |
| 82a4c71bbe | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(load): a pinned version the manager no longer offers failed the load |
| 82bf6bf807 | 2026-12-07 | DUP | DUP | 51a5ed2202 | patch-id | test(maintain): CPA rollback files lacked an upgrade check |
| 83b5841506 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(skills): linked updates could retain stale file identities |
| 83cb642c70 | 2026-07-23 | CODE | REJECT:repo-specific | - | smte_02 | fix: scope the npm package as @lilmgenius/win-hooks and tidy the README |
| 85210ac3ab | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(load): a long winget install wrote no line and read as a stall |
| 85d19ad08e | 2026-03-15 | CODE | REJECT:repo-specific | - | smte_02 | feat: auto-patch plugin hooks for Windows compatibility |
| 861776d962 | 2026-08-20 | DOCS | REJECT:docs-only | - | smte_02 | docs: compress AGENTS.md and give its case list one ordering principle |
| 8633db6269 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(distribution): releases depended on the source checkout |
| 865e64186a | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): a kept-running program stays up after its task starts |
| 865f5d1b83 | 2026-11-06 | CODE | REJECT:test-only | - | smte_02 | test(load): the Windows Terminal drift test planned as win32 on Linux |
| 8689bb7014 | 2026-12-07 | DUP | DUP | 3b1c3e1ae6 | patch-id | test(snapshot): temp aliases hid the canonical profile root |
| 86fde89bff | 2026-12-07 | DUP | DUP | 0a26f06f1c | patch-id | test(runtime): macOS deadline checks counted zombies as alive |
| 871f83dadd | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-01 |
| 87891cb908 | 2026-12-07 | DUP | DUP | 2911c3d531 | patch-id | fix(install): engine checks missed unlinked checkouts |
| 88ce2d92b9 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.51.5 |
| 8953d6d1a0 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(distribution): a candidate could not be installed without Node |
| 895604e80c | 2026-03-16 | CODE | REJECT:repo-specific | - | smte_02 | fix: correct install command and add marketplace manifest |
| 89856052bf | 2026-11-04 | CODE | REJECT:test-only | - | smte_02 | test(qa): tasks 5 and 6 had no harness receipts |
| 8a449121d8 | 2026-11-03 | CODE | REJECT:test-only | - | smte_02 | test(qa): the package boundary had no repeatable scenario |
| 8a5532e06f | 2026-11-25 | CODE | REJECT:repo-specific | - | smte_02 | fix(save): a tool updated outside agenv kept its old pin |
| 8a75ae26ca | 2026-12-07 | DOCS | REJECT:docs-only | - | smte_02 | docs(queue): show how to verify runner tool opt-ins |
| 8afb4fb588 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_02 | fix(skills): a former name redirect resurrected names no link held |
| 8b1384ad5c | 2026-07-21 | DOCS | REJECT:docs-only | - | smte_02 | docs: add CHANGELOG for the 1.10.0 launch |
| 8bea9aaa77 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): a uv tool reinstalled on a Python with no wheel for it |
| 8cbeeefb7e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(doctor): report an agenv folder on PATH that holds no agenv program |
| 8cdb2c4b60 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(vscode): code.cmd paths kept backslashes on Linux and macOS |
| 8ce9f1f972 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): bootstrap and serve a new machine's setup script |
| 8cee6bcec3 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-10 |
| 8d57d16cd3 | 2026-11-11 | CODE | REJECT:repo-specific | - | smte_02 | fix(verify): plugin marketplaces read as pinned by default |
| 8dedaafa2d | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(qa): native-probe still expected init to name pwsh as missing |
| 8ec7112765 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_02 | fix(docs): the quickstart hid the switch between machines |
| 8fcff9ddfa | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_02 | fix(restore): protect the user environment from sandbox paths |
| 8fe11b5c84 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.1.2 |
| 90ed913bdc | 2026-12-05 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.98.3 |
| 91338fe3b5 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(inventory): installed state obscured the active route |
| 914fe00a1e | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-25 |
| 9240516670 | 2026-11-08 | CODE | REJECT:test-only | - | smte_02 | fix(runtime): detached children opened console windows |
| 92fab9dd6b | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.27.1 |
| 93cc7cba48 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(wsl): WSL and its .wslconfig had no adapter |
| 945fe6294f | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): a program the same load installed read back as missing |
| 950b1e3d7f | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(opencode): OpenCode and its settings had no adapter |
| 951567206e | 2026-11-03 | CODE | NEW | gnu-tar-windows-drive-colon #71 | coordinator | fix(packaging): GNU tar on the Windows runner broke the native build |
| 9519f7ca15 | 2026-03-28 | CODE | REJECT:docs-only | - | smte_02 | docs: add work principles section to CLAUDE.md for cross-session consistency |
| 953f55a10d | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(schema): load and save acted on an unchecked profile manifest |
| 972c2fcb52 | 2026-11-30 | DOCS | REJECT:docs-only | - | smte_02 | docs(machines): say how another machine is attached and what it may hold |
| 97824dc382 | 2026-07-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat: re-heal plugin hooks mid-session, not only at SessionStart |
| 97925297cb | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(qa): package-boundary demanded a Windows-only line on every OS |
| 97bc2ffdf7 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): its install check started a heal on every host |
| 98473a353d | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): reserve disk space for each runner session |
| 984abf6cae | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_02 | fix(install): install.ps1 put temp-folder targets on the user PATH |
| 986dbfb90e | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): a winget package registered after its installer returned |
| 98c230b703 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-02 |
| 99191c9b50 | 2026-12-06 | DUP | DUP | 865e64186a | patch-id | fix(lists): a kept-running program stays up after its task starts |
| 999341c1d8 | 2026-08-30 | CODE | REJECT:repo-specific | - | smte_02 | feat: make a win-hooks run visible, and fix the one that never ran |
| 9a05242edd | 2026-11-06 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.62.21 |
| 9a136a71d2 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | feat(win-hooks): reusable repair had no explicit capability adapter |
| 9a140d2205 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(opencodex): provider selection lacked an owned adapter |
| 9a1aebcdad | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): agenv run --routes keeps the runners' model routes |
| 9a1ceeec16 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): bound runner SSH and divert work during outages |
| 9ab42398ac | 2026-12-06 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.105.0 |
| 9bbba028e6 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(gjc): command discovery lacked a verified adapter |
| 9c5eb2ead4 | 2026-12-06 | DUP | DUP | 471fd2783b | patch-id | fix(lists): a kept-running program that exits is started again |
| 9c8ad4e87b | 2026-07-08 | CODE | REJECT:docs-only | - | smte_02 | docs: realign public README |
| 9d87fc5bac | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_02 | fix(native): native cache read errors looked like missing files |
| 9d8a2e00b4 | 2026-12-02 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.88.1 |
| 9dadba73a7 | 2026-11-05 | CODE | REJECT:test-only | - | smte_02 | test(qa): personal-migration still required a snapshot without secrets |
| 9dcf5524a7 | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_02 | fix(verify): Live mode missed temp folders on the user PATH |
| 9dd0f5d110 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-05 |
| 9eb47c0b96 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(openness): keep one person or household out of tracked files |
| 9f363196bc | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(lifecycle): routes could not use a manager a prerequisite brings |
| 9f3f04f410 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.13.7 |
| 9f5ecac64e | 2026-11-04 | CODE | REF | execution-policy-file-block #76 | coordinator | fix(qa): Windows journeys never installed agenv in the guest |
| a0142fae0e | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): reject results that name another unit |
| a01e846a69 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(queue): allow weekly-only Claude admission |
| a078d9f25c | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): agenv installed win-hooks from npm, not the CLI it ships |
| a19511f457 | 2026-11-04 | CODE | NEW | sandbox-home-does-not-isolate-registry #69 | coordinator | fix(lifecycle): a run on another home could write the user PATH |
| a227e93e05 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_02 | fix(docs): the quickstart hid the switch between machines |
| a291ab19bd | 2026-12-07 | DUP | DUP | 26290b52df | patch-id | test(launcher): CPA source checks missed broken config paths |
| a362503597 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(cursor): CLI and desktop capabilities were conflated |
| a387a3c95a | 2026-12-07 | DUP | DUP | 9d87fc5bac | patch-id | fix(native): native cache read errors looked like missing files |
| a3f303ed72 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machine): set BrowserSkill up on a machine, with one hand left |
| a40cb4ec01 | 2026-12-07 | DUP | DUP | 4564e74d9c | patch-id | fix(install): link the agenv command from a checkout |
| a429d055de | 2026-11-04 | CODE | REJECT:docs-only | - | smte_02 | docs(support): no support cell said when its evidence was recorded |
| a51ceebf81 | 2026-03-28 | CODE | REJECT:repo-specific | - | smte_02 | feat: add post-patch verification and BOM/CRLF sanitization |
| a5251bd072 | 2026-12-04 | CODE | REJECT:test-only | - | smte_02 | test(qa): repo-split gave up on gh after one hang |
| a5bc47c345 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(lists): toolchains whose manager came from winget needed two loads |
| a61fcc8d81 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(contract): verify fails while a kept-running program is down |
| a6be485565 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(snapshot): snapshot.ps1 copied whole files a profile saves in part |
| a7d9ad3759 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(startup): version changes left stale launch targets |
| a82ddd2dec | 2026-12-05 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.100.3 |
| a8cbd56101 | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_02 | docs(parity): the clean-guest row did not say how far secrets got |
| a8dd80a8e4 | 2026-07-21 | CODE | REJECT:repo-specific | - | smte_02 | feat: publish win-hooks as an npm CLI (npx win-hooks) |
| a966bc8206 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(machines): measure how many jobs a machine carries at once |
| aab1ee5006 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.14.1 |
| ab0c561f64 | 2026-12-07 | CODE | REJECT:release-ci | - | smte_02 | chore(repo): a PowerShell module cache showed as an untracked folder |
| ab2b93609a | 2026-11-04 | CODE | REJECT:docs-only | - | smte_02 | docs(channels): installation instructions had competing owners |
| ab717a2fb7 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(load): a signing key import without gpg failed only when applied |
| abce36886a | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(win-hooks): agenv pinned the win-hooks marketplace to a removed tag |
| ac6a2c02e7 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_02 | fix(contribute): an unknown --kind or unreadable receipt was not refused |
| acf704d193 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(hermes): environment boundaries lacked support evidence |
| ada60695d7 | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_02 | fix(restore): keep sandbox tests away from the user environment |
| ae0adede6f | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-28 |
| ae6dcc5fd0 | 2026-11-04 | CODE | REJECT:test-only | - | smte_02 | test(distribution): candidate installs had no clean-guest proof |
| af97e42a7b | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_02 | fix(path): POSIX launch contexts were conflated |
| b007eaeba7 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(skills): add the agenv entry skill |
| b042f2bed2 | 2026-11-03 | CODE | REJECT:test-only | - | smte_02 | test(save): the QA failure case depended on CPU scheduling |
| b0f0a47329 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_02 | fix(executor): one step that never returned held a load open forever |
| b1a28ee7f7 | 2026-12-05 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.97.8 |
| b1a2c86c06 | 2026-11-04 | CODE | REJECT:release-ci | - | smte_02 | ci(verify): every push queued a macOS job the account cannot afford |
| b1ea85bcb0 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(load): restores did not reconcile an owned state difference |
| b21e4a8799 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.51.0 |
| b298f2858a | 2026-12-03 | DOCS | REJECT:docs-only | - | smte_02 | docs(readme): the README described an unversioned private package |
| b2c4eda359 | 2026-12-03 | CODE | REJECT:test-only | - | smte_02 | test(win-hooks): no test here proved CASE-07 |
| b3029855cf | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | smte_02 | feat(verify): fail on a skill link whose target is gone |
| b30b59c8d0 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(skills): the load skill had no undo or blocked-action guidance |
| b31670076d | 2026-11-06 | CODE | REJECT:test-only | - | smte_02 | test(claims): completion marks named no evidence that drives the CLI |
| b425e7dedd | 2026-11-03 | CODE | REJECT:release-ci | - | smte_02 | chore(release): v0.46.1 |
| b42b92313d | 2026-12-07 | CODE | REJECT:release-ci | - | smte_02 | ci(docs): enforce the repository Markdown budget |
| b47368aca5 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_02 | fix(load): a new PC never imported the signing key |
| b501edb8a7 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(skills): the contribute skill checked the engine with genv --help |
| b5a22258aa | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(load): the load log named no cause for a failed action |
| b5b9624675 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | fix(save): two save tests failed on macOS and Linux runners |
| b5e5810a39 | 2026-11-30 | CODE | REJECT:refactor | - | smte_03 | refactor(machines): one owner each for git, ssh, steps, data root |
| b639fcbf55 | 2026-11-30 | CODE | REJECT:refactor | - | smte_03 | refactor(openness): name clean guests by role, cite receipts by id |
| b690609665 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(lab): a guest's display could not be captured as evidence |
| b75fd22ff6 | 2026-10-20 | CODE | NEW | git-bash-text-mode-hides-crlf #70 | coordinator | chore(floor): the agent contract and commit checks drifted from repokit |
| b772ed1048 | 2026-11-03 | CODE | REJECT:test-only | - | smte_03 | test(packaging): native delivery lacked a clean-host proof |
| b85d460f5b | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-11 |
| b8921c7170 | 2026-11-19 | DOCS | REJECT:docs-only | - | smte_03 | docs(skill): a bare hook exit code was diagnosed without its stderr |
| b94335b26b | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): reserve physical memory for each new session |
| b9714e52b2 | 2026-11-27 | CODE | REJECT:repo-specific | - | smte_03 | feat(launchers): a POSIX table of CPA account limits and tickets |
| ba59f42327 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(cli): environment commands followed different execution paths |
| bad53944f9 | 2026-11-30 | CODE | REJECT:repo-specific | - | smte_03 | fix(run): showing the lanes of a never-used runner creates nothing |
| bb142f44d7 | 2026-12-07 | DUP | DUP | 7846d41757 | patch-id | fix(win-hooks): retried unstable bundle captures |
| bb45ecc551 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): allow Windows SSH test cleanup to finish |
| bb69ef6768 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(init): an existing profile and unpinned tools showed only in text |
| bc0adafc26 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(names): the matrix and test scratch kept the product's old name |
| bc6090844e | 2026-12-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(machines): runner sessions could not run python, uv, ffmpeg, docker |
| bc82103e50 | 2026-12-07 | DOCS | REJECT:docs-only | - | smte_03 | docs(contract): codex drift checks stopped at Windows Update |
| bc9beaafb2 | 2026-11-04 | CODE | NEW | scheduled-task-battery-defaults #66 | coordinator | fix(lab): guest tasks stayed queued while the host ran on battery |
| bdd64ea964 | 2026-12-06 | DOCS | REJECT:docs-only | - | smte_03 | docs(contract): move maintenance procedures to owner docs |
| bdf33ddcfc | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(load): Windows Terminal's own rewrite of its settings read as drift |
| be212fe18d | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.21.1 |
| bf15a419c4 | 2026-04-15 | CODE | COVERED | cmd-bom-displaces-label | smte_03 | fix: detect BOM in plugin-shipped wrappers outside hooks/ dirs - check_bom now also scans every file reference |
| bf3ce85ff4 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(git): a clean Windows load stopped because git had no version |
| bf556143c4 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(gh): GitHub CLI could only be detected, so a load left it out |
| bf63c42f39 | 2026-04-09 | CODE | COVERED | cmd-bom-displaces-label | smte_03 | feat: detect and auto-repair BOM in plugin scripts and recursive wrappers |
| c01da6e84a | 2026-11-04 | CODE | REJECT:test-only | - | smte_03 | test(qa): the quickstart failed on Linux where Codex was missing |
| c0364563df | 2026-11-04 | CODE | REJECT:test-only | - | smte_03 | test(architecture): language and shell choices lacked measurements |
| c05f48bbe8 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.51.2 |
| c1516cce5e | 2026-12-06 | DUP | DUP | a01e846a69 | patch-id | fix(queue): allow weekly-only Claude admission |
| c19408ee17 | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(contribute): a JSON file that was not a QA receipt crashed it |
| c1d7f15c29 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(lists): a removed entry's launcher stops restarting its program |
| c2ce2dc825 | 2026-12-05 | DUP | DUP | 69b25cf854 | patch-id | feat(queue): spread Claude launches across weekly reset days |
| c2d90d11c6 | 2026-08-20 | CODE | REJECT:docs-only | - | smte_03 | docs: give win-hooks one sentence, and one place that owns it |
| c3324b968d | 2026-05-31 | CODE | REJECT:repo-specific | - | smte_03 | feat: detect and auto-recreate missing _hooks/ wrappers referenced by hooks.json |
| c33c24d1cb | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): bound runner SSH and divert work during outages |
| c35e9df644 | 2026-11-27 | DOCS | REJECT:docs-only | - | smte_03 | docs(verify): assigned scheduled outcomes to an operator |
| c470fa05d6 | 2026-11-07 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.62.25 |
| c4c17c5bff | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_03 | fix(profiles): agenv pinned a win-hooks CLI missing four fixes |
| c4e0e55eda | 2026-03-17 | CODE | REJECT:docs-only | - | smte_03 | docs: sync gitattributes and README with bash rewrite |
| c586abd48f | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(heal): a restored root above the installed version broke the plugin |
| c595268b03 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(win-hooks): followed newer agenv installs from the watcher |
| c5ad45256e | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(adapters): a failed detection probe read as an absent tool |
| c6ddcaa1de | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | perf(environment): end-to-end setup speed was unmeasured |
| c7e73107dd | 2026-11-04 | CODE | REJECT:test-only | - | smte_03 | test(qa): the quickstart's Codex stand-in read as a foreign install |
| c7e8b28680 | 2026-11-03 | CODE | REJECT:refactor | - | smte_03 | chore(repo): start show-me-the-env from the product half of vibeghost |
| c83bab457e | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(qa): follow-conflict staged the shared working tree, not a commit |
| c96526cf25 | 2026-12-04 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.96.5 |
| c9bd2f1299 | 2026-11-30 | CODE | REJECT:repo-specific | - | smte_03 | feat(skills): a skill that picks a role for another computer |
| ca4a09e791 | 2026-07-10 | CODE | REJECT:repo-specific | - | smte_03 | Make win-hooks usable from Codex on Windows |
| ca5e47a714 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(proxy): updates did not reconcile persistent launch routes |
| ca9f079027 | 2026-12-06 | DUP | DUP | a61fcc8d81 | patch-id | feat(contract): verify fails while a kept-running program is down |
| cbf2deac23 | 2026-11-04 | CODE | REJECT:release-ci | - | smte_03 | ci(workflows): jobs had no runner while hosted minutes were blocked |
| cc4b8cb223 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | feat(runner): a unit that needs codex may run codex exec |
| cdd7cffaed | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | fix(packaging): the Linux binary could not start on a clean Ubuntu guest |
| ce5c5b3831 | 2026-11-06 | CODE | REJECT:test-only | - | smte_03 | test(qa): a settings file the second guest load planned named no cause |
| ce6f6ef4ab | 2026-12-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(win-hooks): this repository could not serve the win-hooks plugin |
| cef76e66e5 | 2026-12-07 | DUP | DUP | b94335b26b | patch-id | fix(queue): reserve physical memory for each new session |
| cf5efbcebe | 2026-06-20 | CODE | REJECT:docs-only | - | smte_03 | docs: reorganize the case catalog and lift Work Principles to the top |
| cf67a7c703 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-35 |
| d04a55857e | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(init): a selected tool missing here was recorded without a version |
| d1cb31bfb5 | 2026-12-05 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.97.6 |
| d24a36995f | 2026-11-04 | CODE | REJECT:refactor | - | smte_03 | refactor(adapters): adapters exported helpers nothing imported |
| d301fdc599 | 2026-07-21 | DOCS | REJECT:docs-only | - | smte_03 | docs: align the README pitch with dual-host (Claude Code / Codex) support |
| d32c7e0c69 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(download): the native build crashed writing a download |
| d34267d6e6 | 2026-08-19 | CODE | REJECT:refactor | - | smte_03 | refactor!: rebuild win-hooks as a single Node engine |
| d34a5b5ae7 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): limit automatic handoffs on a confirmed empty week |
| d44bbb5834 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.27.3 |
| d47fecd6ff | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(path): a fresh ~/.config left group-writable broke user services |
| d480931903 | 2026-06-20 | CODE | REJECT:repo-specific | - | smte_03 | feat: self-tune SessionStart timeout per plugin count and add a run heartbeat |
| d4ed13cb5e | 2026-12-02 | CODE | REJECT:release-ci | - | smte_03 | chore(release): ship win-hooks 1.16.0 checking Codex user hooks |
| d55982ae66 | 2026-08-31 | CODE | REJECT:docs-only | - | smte_03 | docs: state the dispatcher rule as one case instead of a gap and its closure |
| d55cb1b52c | 2026-07-21 | CODE | REJECT:refactor | - | smte_03 | refactor: share JSON-decode, Python, and JSON-validate helpers via plugins.sh (SSOT) |
| d69bb0a4f8 | 2026-07-09 | CODE | REJECT:refactor | - | smte_03 | refactor: extract shared plugin helpers into scripts/lib/plugins.sh (SSOT) |
| d6aafd0dbd | 2026-11-04 | CODE | REJECT:test-only | - | smte_03 | test(migration): a stalled guest load held the lab guest for two hours |
| d7478cb8f0 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-32 |
| d782bae327 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(lab): Windows guests had no signed-in desktop session |
| d7cb6cff2a | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | feat(profile): round-trip the GnuPG agent settings file |
| d7ed16a183 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | fix(inventory): a linked temp home read user tools as system ones |
| d7fe79a6d6 | 2026-11-25 | DOCS | REJECT:docs-only | - | smte_03 | docs(contract): the update rule named every consumer but the profile pin |
| d8163fa513 | 2026-12-07 | CODE | REJECT:release-ci | - | smte_03 | ci(macos): public macOS checks lost their weekly run |
| d8d8aa325c | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-27 |
| d90f79aa7c | 2026-12-06 | DUP | DUP | ecfdd81600 | patch-id | docs(contract): name the programs a profile keeps running |
| d911abe8e8 | 2026-11-04 | CODE | REJECT:test-only | - | smte_03 | test(prerequisites): selected routes lacked clean-guest proof |
| d9b6a29364 | 2026-11-04 | CODE | REJECT:ui-only | - | smte_03 | fix(ui): wide and mid-width windows misplaced their content |
| da661424e8 | 2026-11-04 | CODE | REJECT:docs-only | - | smte_03 | docs(architecture): language migration lacked measured justification |
| da7b97f93e | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(install): register agenv from a checkout and verify by route |
| db6fd3a44f | 2026-12-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.93.1 |
| db8adbf368 | 2026-11-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(skills): detect missing remote skill folders |
| dbd2ec7f9b | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(verify): distinguish expired Codex app authentication |
| dc4d34e467 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-19 |
| dce8b519d6 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(verify): accept profiles without Codex declarations |
| dd8294b138 | 2026-12-06 | DUP | DUP | 30fd9f42ce | patch-id | docs(lists): state what the launcher measurement showed |
| ddf3c8d7d6 | 2026-11-04 | CODE | REJECT:ui-only | - | smte_03 | feat(ui): environment actions required terminal knowledge |
| de47d1c763 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(machines): one big results folder held a whole pass for minutes |
| df3294d084 | 2026-11-04 | CODE | REJECT:docs-only | - | smte_03 | docs(support): G's adapter cells did not say when they were recorded |
| df3b521e7b | 2026-11-08 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.62.26 |
| df5c5dcf9d | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-20 |
| dfa75b7400 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(skills): a skill link swap left its name missing to open sessions |
| dfab3f31b4 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | feat(quota): a guard warns before the proxy's Claude accounts run dry |
| dfed1842df | 2026-12-01 | CODE | REJECT:repo-specific | - | smte_03 | feat(verify): fail a checkout whose skills reach no agent |
| e0caeb1ca5 | 2026-12-06 | DOCS | REJECT:docs-only | - | smte_03 | docs(llms): add a raw-link guide for web chats |
| e0df4d5eb4 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_03 | feat(queue): choose the cheapest permitted route by work kind |
| e15ac114cc | 2026-07-09 | CODE | REJECT:repo-specific | - | smte_03 | feat: WH_BASH_EXE override and unconditional run-hook.cmd refresh (CASE-27) |
| e163e08d9d | 2026-11-06 | DOCS | REJECT:docs-only | - | smte_03 | docs(parity): the clean-guest secrets restore ran end to end |
| e1feb55bf4 | 2026-11-25 | CODE | REJECT:repo-specific | - | smte_03 | fix(save): a shell started before an update could pull a pin back |
| e26a6c8164 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(save): parallel reads could produce inconsistent profiles |
| e30e5c54fd | 2026-12-04 | CODE | REJECT:test-only | - | smte_03 | test(runtime): a parent that failed to start its grandchild said nothing |
| e32f1f4948 | 2026-03-17 | CODE | REJECT:repo-specific | - | smte_03 | fix: resolve cross-machine patching failures and improve robustness |
| e386772b22 | 2026-11-30 | CODE | REJECT:repo-specific | - | smte_03 | feat(contract): measure a Codex hook bundle during a timeout burst |
| e3944563fc | 2026-12-05 | DUP | DUP | 4429afa1ac | patch-id | fix(run): a second routes keeper or queue watcher exits at start |
| e3b81fbed8 | 2026-11-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(cli): the approve hint of save and load dropped the preview's flags |
| e3f1fce8af | 2026-12-04 | CODE | REJECT:docs-only | - | smte_03 | docs(readme): install, skills and support sat buried in internal history |
| e3f69a244c | 2026-08-31 | CODE | REJECT:docs-only | - | smte_03 | docs: state the bash requirement where it is still true |
| e4241de027 | 2026-12-07 | DUP | DUP | c595268b03 | patch-id | fix(win-hooks): followed newer agenv installs from the watcher |
| e45ac750f5 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(skills): a former name pointed only at the new skill's scripts root |
| e468c6cec1 | 2026-11-25 | CODE | REJECT:refactor | - | smte_03 | refactor(save): a tool's version lives in its pin alone |
| e48eec8e32 | 2026-12-01 | CODE | REJECT:repo-specific | - | smte_03 | fix(heal): another plugin's removed version root stayed broken (CASE-36) |
| e5021086ff | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.51.1 |
| e5044a6f92 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(names): removed retired names from docs and test cases |
| e50d09a8fb | 2026-07-21 | CODE | REJECT:refactor | - | smte_03 | refactor: share the Codex wrapper-body core via wh_wrapper_exec_body (SSOT) |
| e588f7feaa | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): blocked quota still admitted Claude work |
| e5e3d322f9 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-22 |
| e67183e812 | 2026-12-06 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.105.5 |
| e73f073448 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(machines): a runner keeps its own cap, memory floor and priority |
| e833e03c6f | 2026-07-21 | CODE | REJECT:test-only | - | smte_03 | test: add a Codex-lane synthetic test guarding python-wrapper drift |
| e870786ab7 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | feat(heal): a skill path an installer swapped broke an open session |
| e8e2a95485 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(contribute): capability gaps lacked a safe contribution path |
| ea4791a48e | 2026-11-04 | CODE | REJECT:release-ci | - | smte_03 | ci(qa): the aside case never ran in CI |
| ea679f83e3 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(skill-links): profile load left scheduled sources stale |
| eb1fb8b0ae | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(plan): environment changes lacked reproducible plans |
| eb5656cf5f | 2026-11-05 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.62.11 |
| eb5907ac96 | 2026-11-27 | CODE | REJECT:repo-specific | - | smte_03 | feat(launchers): a Desktop restart clears CPA's in-memory cooldowns |
| ebad213691 | 2026-12-04 | CODE | REJECT:docs-only | - | smte_03 | docs(contract): updates and the runtime preflight left CONTRACT.md |
| ecd629babb | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): reject results that name another unit |
| ecfdd81600 | 2026-12-05 | DOCS | REJECT:docs-only | - | smte_03 | docs(contract): name the programs a profile keeps running |
| ed2d8e8332 | 2026-07-21 | CODE | COVERED | windowsapps-python3-stub-needs-probe | smte_03 | fix: bake a resolved Python into Codex python-hook wrappers (CASE-09 parity) |
| ed539ff056 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(support): clean-guest installs were still marked unverified |
| ede422f01f | 2026-11-22 | CODE | NEW | git-bash-msystem-path-mismatch #71 | coordinator | test(snapshot): the push died silently when node started from Git Bash |
| edeba9e380 | 2026-12-05 | CODE | REJECT:repo-specific | - | smte_03 | fix(win-hooks): restore plugin roots on the next install observer |
| ee0ce7d710 | 2026-12-04 | CODE | REJECT:release-ci | - | smte_03 | feat(release): versions never reached npm, so npx could not run agenv |
| ee15babee9 | 2026-12-06 | CODE | REJECT:test-only | - | smte_03 | fix(test): keep-running test held absolute home paths |
| eec3ec74da | 2026-09-01 | CODE | REJECT:repo-specific | - | smte_03 | feat: delete the pre-descriptor wrappers the map replaced (CASE-34) |
| ef5a1f2cc7 | 2026-11-03 | CODE | REJECT:repo-specific | - | smte_03 | feat(schema): environment actions lacked a typed boundary |
| f09f53915a | 2026-11-19 | CODE | REJECT:release-ci | - | smte_03 | fix(release): npm publishing failed on an expired repository token |
| f0abe83f09 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | feat(quota): the guard takes a held Claude account out of the rotation |
| f0bbf0d161 | 2026-08-19 | CODE | REJECT:repo-specific | - | smte_03 | fix: declare the SessionStart hook timeout in seconds, not milliseconds |
| f1346a3313 | 2026-11-04 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(runtime): a deadline left part of a growing process tree running |
| f1ad29ac1e | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(qa): a CI job reset the guest under the secrets migration run |
| f2c8a18158 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(adapters): a slow Get-AppxPackage read as no answer on a cold runner |
| f32d960531 | 2026-12-04 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.97.2 |
| f4202a2d83 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(load): an installer rewrote settings the same load had just written |
| f4a1d3e64e | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-30 |
| f4d8ca6689 | 2026-12-07 | CODE | REJECT:refactor | - | smte_03 | chore(docs): the web-chat guide lacked a checked full copy |
| f570d47c2a | 2026-12-01 | CODE | REJECT:repo-specific | - | smte_03 | feat(verify): fail a local plugin checkout behind its release |
| f5ce930493 | 2026-12-07 | CODE | REJECT:repo-specific | - | smte_03 | fix(lab): report a failed guest restart request before waiting |
| f5d3be73ea | 2026-12-04 | CODE | REJECT:test-only | - | smte_03 | test(ci): two Windows flakes failed with no word of why |
| f5f60254ef | 2026-11-09 | CODE | REJECT:repo-specific | - | smte_03 | fix(install): report temp target refusal before profile mismatch |
| f667a31e03 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(queue): reserve runner session seats for CI jobs |
| f66f2d57c2 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(load): profile settings never reached an adapter's configure |
| f6842700c4 | 2026-12-05 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.101.0 |
| f6e90729d4 | 2026-12-03 | CODE | REJECT:docs-only | - | smte_03 | docs(release): release bodies had no stored bullets to render |
| f7d146ab19 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(adapters): verified cells written "(tier G, guest)" read as unproven |
| f815b58884 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-31 |
| f898d13e74 | 2026-11-27 | DOCS | REJECT:docs-only | - | smte_03 | docs(verify): gated unattended memory maintenance on evidence |
| f90d2b4d0f | 2026-11-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(load): Claude plugin installs rewrote settings the load had written |
| f93ee29521 | 2026-12-07 | DUP | DUP | e588f7feaa | patch-id | fix(queue): blocked quota still admitted Claude work |
| f96409a25d | 2026-12-06 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): hide sandbox CLI subprocess windows |
| fa1714d209 | 2026-12-03 | CODE | REJECT:test-only | - | smte_03 | test(win-hooks): no test here proved CASE-12 |
| fa75971e79 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.52.1 |
| fad29ac4c2 | 2026-11-03 | CODE | REJECT:release-ci | - | smte_03 | chore(release): v0.13.2 |
| faedd2462a | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | feat(terminals): session tools lacked platform-aware recommendations |
| fb1aa769cd | 2026-12-07 | DUP | DUP | bc82103e50 | patch-id | docs(contract): codex drift checks stopped at Windows Update |
| fc75c2e581 | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(skills): a merged skill's old name broke every caller's scripts path |
| fd523aa5be | 2026-12-02 | CODE | REJECT:repo-specific | - | smte_03 | fix(names): comments cited Arcadea's fixes under its old name |
| fdd175ab91 | 2026-11-04 | CODE | REJECT:repo-specific | - | smte_03 | fix(cli): Ctrl+C killed a load mid-step instead of cancelling it |
| fef7b3b0b7 | 2026-12-06 | CODE | REJECT:repo-specific | - | smte_03 | fix(win-hooks): preserve edited bundles and verify watcher startup |
| fefbb7863f | 2026-12-06 | DUP | DUP | 705e61da9d | patch-id | fix(lists): an entry its own service takes over drops its agenv task |
| ff4a331c6c | 2026-11-12 | CODE | REJECT:repo-specific | - | smte_03 | fix(verify): Live mode let Windows Update restart a signed-in machine |

## show-me-the-env pull requests and issues

Every PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #1 | CLOSED | REJECT:product-feature | - | gh lane | Add Codex Windows hook support |
