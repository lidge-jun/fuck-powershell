# LilMGenius/show-me-the-env coverage (261207 macOS/Linux mining)

One row per candidate commit, then one row per macOS/Linux-titled pull request or issue.
Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),
COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,
dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge
commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row
was resolved by the coordinator against the final case files).

Commit totals: 207 rows; REJECT 185, DUP 10, COVERED-NOT-CITED 4, NEW 3, REF 3, COVERED 2.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 0177e2d607 | 2026-11-04 | CODE | REJECT:repo-specific | Installer omitted its own bin directory from PATH. | LilMGenius_show-me-the-env_01 | feat(grok-build): lifecycle support lacked explicit boundaries |
| 02db325ad1 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(qa): the Windows measurement opened windows outside a desktop |
| 030d66a8e6 | 2026-12-07 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_01 | refactor(lists): keepRunning integration lived in the list registry |
| 036d752f01 | 2026-11-30 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | fix(docs): Codex truncates the root instructions |
| 045e874e62 | 2026-11-04 | DOCS | REJECT:repo-specific | Binary-specific libatomic prerequisite. | LilMGenius_show-me-the-env_01 | docs(install): the native route named no installer or Linux prerequisite |
| 0a26f06f1c | 2026-12-07 | CODE | COVERED-NOT-CITED zombie-signal-zero-process-alive | cluster member, not cited | coordinator | test(runtime): macOS deadline checks counted zombies as alive |
| 0acda785d6 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(openclaw): service ownership lacked lifecycle verification |
| 0b3f4ec5f6 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(lazycodex): augmentation ownership was implicit |
| 0be564a1ed | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | refactor: dispatch every hook through node instead of searching for bash |
| 0c9acf027c | 2026-12-07 | CODE | REJECT:test-only | Copied Node failure lacks a diagnosed OS mechanism. | LilMGenius_show-me-the-env_01 | test(claude-code): copied Node binaries failed to launch |
| 0ce51611ff | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(follow): the local-edit defect was never planted on Linux |
| 0d93e4f0ed | 2026-12-02 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(machines): runner skill folders follow the sources every hour |
| 0f532441b4 | 2026-08-20 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_01 | refactor: keep one file for the patch surface, since a skill is a superset of a command |
| 0fc39467d4 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(windows-terminal): Windows Terminal settings had no owner |
| 10a6ab2564 | 2026-11-03 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(qa): scenario receipts could not prove their execution |
| 147cb9f45a | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(follow): profile adoption implicitly trusted future changes |
| 1858ca77f3 | 2026-11-03 | CODE | REJECT:windows-only | macOS canonicalization was already present. | LilMGenius_show-me-the-env_01 | fix(path): an 8.3 temp path hid the intended command on Windows CI |
| 193085e505 | 2026-12-07 | DUP | DUP | 0c9acf027c | patch-id | test(claude-code): copied Node binaries failed to launch |
| 1c5ba436e4 | 2026-11-04 | CODE | NEW electron-chrome-sandbox-setuid-root #87 |  | coordinator | fix(qa): Electron on the Ubuntu guest refused to start unsandboxed |
| 1c88e22fd3 | 2026-12-03 | CODE | REF zombie-signal-zero-process-alive #83 |  | coordinator | test(runtime): the tree test read a killed zombie grandchild as alive |
| 1d1a34a4ec | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(kiro): the founder's Kiro had no adapter to reproduce it |
| 214265b5b0 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(codex): user hooks opening with a quoted path failed in PowerShell |
| 219be6bab5 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(lifecycle): a failed offers check read as an unavailable version |
| 243cd7f8af | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(qa): desktop-shell live pushed its candidate to a drive root |
| 24e76cda78 | 2026-11-03 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(prerequisites): empty-machine dependencies were assumed |
| 25246b398a | 2026-12-07 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_01 | refactor(lists): separate the keep-running list handler |
| 279b7a9a9a | 2026-12-07 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_01 | chore(release): v0.105.8 |
| 27c312cbd0 | 2026-11-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(load): agenv load and save left every manifest list to bootstrap |
| 28d85c7059 | 2026-12-05 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(load): restore profile-owned Windows logon tasks |
| 2988284eeb | 2026-11-03 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_01 | chore(release): v0.20.1 |
| 2a0a37a8d2 | 2026-11-27 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(launchers): a Desktop table of CPA account limits and tickets |
| 2a7d16625d | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(packaging): private profile data lacked a release boundary |
| 2cffb2468e | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(qa): the plan's F3 guest journeys had no cases |
| 2d96107a4f | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(load): a sandboxed run wrote the real user PATH and environment |
| 2f5ff49324 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(claude): installation routes lacked verified lifecycle support |
| 3059b0e2fd | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(aside): the release the founder runs had no pinned installer |
| 30cdcb6dc2 | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | refactor: replace generated wrapper scripts with one descriptor per patched hook |
| 30e3d02dae | 2026-12-07 | DUP | DUP | 25246b398a | patch-id | refactor(lists): separate the keep-running list handler |
| 32a54b60e9 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(qa): the F1 compliance audit had no report to run |
| 32ac4af881 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(follow): an update overwrote a setting the person had changed |
| 3492da3ed9 | 2026-11-21 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(verify): fail Live when headless shells start at normal priority |
| 34b7c6e21b | 2026-11-06 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs(contract): the platform table claimed a macOS CI run |
| 37cc88f287 | 2026-12-06 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(lists): keep the profile's background programs running |
| 382b5b5d14 | 2026-12-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(win-hooks): stop orphaned scheduled watcher processes |
| 3a58301adb | 2026-08-20 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat: collapse status and fix into one /win-hooks:patch |
| 3b1c3e1ae6 | 2026-12-07 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test(snapshot): temp aliases hid the canonical profile root |
| 3c2c6df2f6 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(adapters): Windows app detection failed where no PowerShell exists |
| 3e59eb876a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | chore(release): v0.105.7 |
| 40f967724f | 2026-08-19 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: let the README paragraphs wrap themselves |
| 4242450cda | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs(support): the PC window had no support cells or install line |
| 44bff59f31 | 2026-12-07 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | fix(docs): the install and approval guidance overstated behavior |
| 44e2cd8621 | 2026-12-06 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_01 | chore(release): v0.103.0 |
| 453c227058 | 2026-12-07 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(maintain): verify CPA Apply retains the previous release |
| 4564e74d9c | 2026-12-07 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(install): link the agenv command from a checkout |
| 461c610a4e | 2026-11-04 | CODE | REJECT:ui-only |  | LilMGenius_show-me-the-env_01 | feat(desktop): application readiness lacked separate evidence |
| 474eb754c4 | 2026-11-04 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(profiles): reusable environments lacked a safe public recipe |
| 48d6479b94 | 2026-08-19 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: give the engineering notes one home |
| 49a35fe79f | 2026-11-05 | CODE | REJECT:product-feature |  | LilMGenius_show-me-the-env_01 | feat(adapters): rhwp had no adapter or support row |
| 500d0df0ac | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(qa): a journey capture showed the guest but not what agenv did |
| 517e78f6de | 2026-11-04 | CODE | REJECT:ui-only |  | LilMGenius_show-me-the-env_01 | feat(ui): catalog profiles could only be adopted from a terminal |
| 51a5ed2202 | 2026-12-07 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(maintain): CPA rollback files lacked an upgrade check |
| 53f8169458 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(lifecycle): a failed detection or offer read as absent or unpinnable |
| 5630c0ddd9 | 2026-11-03 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_01 | refactor(runtime): application and profile roots were coupled |
| 5709ff1c75 | 2026-08-19 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: lead the README with the install, and give every release one shape |
| 570d8a9408 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(gemini): Gemini CLI and its settings had no adapter |
| 58abae09ef | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(qa): the shipped binary's journeys had no end-to-end surface check |
| 59dceb0ce1 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(lifecycle): owned installs and person-only steps had no route |
| 5a08930c84 | 2026-12-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(lists): keepRunning refuses product task names |
| 5a168c9867 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(lab): the Ubuntu marker path read as a personal home path |
| 5a635392a4 | 2026-11-04 | CODE | NEW apt-package-index-stale-or-missing #81 |  | coordinator | fix(prerequisites): apt installs failed on a machine with a stale index |
| 5da6238a74 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(adapters): PowerShell probes wrote a module cache into the caller |
| 5dc783c915 | 2026-11-06 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(lists): most list managers and connectors had no load or save test |
| 5dd0211bfd | 2026-11-06 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(lists): the Git for Windows gpg test planned as win32 on Linux |
| 5e4de6f82a | 2026-12-07 | CODE | REJECT:inferred without observed platform evidence | procfs-sweep-read-errors-not-process-exits | coordinator | fix(runtime): report an incomplete procfs timeout sweep |
| 5eb614989e | 2026-12-07 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_01 | ci(macos): a weekly macOS run turned main red with nothing to check it |
| 5f41726ef0 | 2026-11-04 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_01 | ci(qa): macOS runs spent 10x minutes on every push |
| 6164bbe312 | 2026-06-20 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: slim and realign the case catalog, README, and diagnostics |
| 66505eb362 | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(lazycodex): the git-path test failed wherever git sat in /usr/bin |
| 67fc778cb3 | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(qa): load and skill-links cases failed on other runners' paths |
| 682c39c537 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(lab): cases could not copy a file into a guest |
| 6884a85afc | 2026-12-07 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(runner): taskkill coverage assumed Windows on macOS |
| 68b56d457e | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(lifecycle): a tool could not run after another without requiring it |
| 6948c55a1b | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(codex): runtime readiness was conflated with installation |
| 6966595888 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(adapters): a Windows probe path threw on the Linux runner |
| 69ccc143a6 | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(path): persisted Windows commands were not launch-verified |
| 6a25743fb3 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(lists): keep the profile's background programs running |
| 6ddd88898b | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(claude): Windows runners' 8.3 temp paths hid the native route |
| 6f9dae4e3f | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(release): a candidate could not carry the PC window |
| 6fb6c740e7 | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs(product): adoption claims lacked release evidence |
| 70748923ac | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(executor): an action past its deadline freed its locks mid-write |
| 70b5a6124a | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | chore(release): v0.92.0 |
| 70d9a5ee52 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(save): a file rewritten during a save could still be captured |
| 719e815e1e | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(lab): the lab had no clean Linux guest to restore and run |
| 72d180e242 | 2026-12-07 | DUP | DUP | 6884a85afc | patch-id | test(runner): taskkill coverage assumed Windows on macOS |
| 78e97f0220 | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs(support): the PC window passed its clean-guest runs |
| 7b921d71fc | 2026-11-04 | CODE | COVERED apt-package-index-stale-or-missing | cluster member, not cited | coordinator | fix(qa): the Ubuntu measurement found no package index |
| 7ccc5f9249 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(aside): the Aside CLI and its settings had no adapter |
| 7cfbb32ffe | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(proxy): cli-proxy-api asked for permissions plans cannot carry |
| 7e10a99939 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(vscode): editor installation lacked command verification |
| 81a4a4f868 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | fix(machines): a fallback model cooling down still took units |
| 82a4c71bbe | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(load): a pinned version the manager no longer offers failed the load |
| 82bf6bf807 | 2026-12-07 | DUP | DUP | 51a5ed2202 | patch-id | test(maintain): CPA rollback files lacked an upgrade check |
| 85210ac3ab | 2026-11-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(load): a long winget install wrote no line and read as a stall |
| 85d19ad08e | 2026-03-15 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | feat: auto-patch plugin hooks for Windows compatibility |
| 861776d962 | 2026-08-20 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: compress AGENTS.md and give its case list one ordering principle |
| 8633db6269 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(distribution): releases depended on the source checkout |
| 86350e0545 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | chore(release): v0.10.1 |
| 865e64186a | 2026-12-05 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(lists): a kept-running program stays up after its task starts |
| 865f5d1b83 | 2026-11-06 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(load): the Windows Terminal drift test planned as win32 on Linux |
| 8689bb7014 | 2026-12-07 | DUP | DUP | 3b1c3e1ae6 | patch-id | test(snapshot): temp aliases hid the canonical profile root |
| 86fde89bff | 2026-12-07 | DUP | DUP | 0a26f06f1c | patch-id | test(runtime): macOS deadline checks counted zombies as alive |
| 871f83dadd | 2026-12-03 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(win-hooks): no test here proved CASE-01 |
| 8953d6d1a0 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(distribution): a candidate could not be installed without Node |
| 8a449121d8 | 2026-11-03 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_01 | test(qa): the package boundary had no repeatable scenario |
| 8b1384ad5c | 2026-07-21 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: add CHANGELOG for the 1.10.0 launch |
| 8cdb2c4b60 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(vscode): code.cmd paths kept backslashes on Linux and macOS |
| 91338fe3b5 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(inventory): installed state obscured the active route |
| 93cc7cba48 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(wsl): WSL and its .wslconfig had no adapter |
| 950b1e3d7f | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(opencode): OpenCode and its settings had no adapter |
| 97824dc382 | 2026-07-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat: re-heal plugin hooks mid-session, not only at SessionStart |
| 97925297cb | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(qa): package-boundary demanded a Windows-only line on every OS |
| 98473a353d | 2026-12-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | fix(queue): reserve disk space for each runner session |
| 99191c9b50 | 2026-12-06 | DUP | DUP | 865e64186a | patch-id | fix(lists): a kept-running program stays up after its task starts |
| 9a136a71d2 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_01 | feat(win-hooks): reusable repair had no explicit capability adapter |
| 9a140d2205 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(opencodex): provider selection lacked an owned adapter |
| 9bbba028e6 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_01 | feat(gjc): command discovery lacked a verified adapter |
| 9c8ad4e87b | 2026-07-08 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_01 | docs: realign public README |
| 9f363196bc | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(lifecycle): routes could not use a manager a prerequisite brings |
| a078d9f25c | 2026-12-04 | CODE | REJECT:windows-only |  | LilMGenius_show-me-the-env_02 | fix(win-hooks): agenv installed win-hooks from npm, not the CLI it ships |
| a11efb842e | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | fix(qa): one GitHub 504 made the repository-split case inconclusive |
| a227e93e05 | 2026-12-07 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(docs): the quickstart hid the switch between machines |
| a362503597 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | feat(cursor): CLI and desktop capabilities were conflated |
| a3f303ed72 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | feat(machine): set BrowserSkill up on a machine, with one hand left |
| a40cb4ec01 | 2026-12-07 | DUP | DUP | 4564e74d9c | patch-id | fix(install): link the agenv command from a checkout |
| a429d055de | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(support): no support cell said when its evidence was recorded |
| a5251bd072 | 2026-12-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(qa): repo-split gave up on gh after one hang |
| a7d9ad3759 | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(startup): version changes left stale launch targets |
| a8dd80a8e4 | 2026-07-21 | CODE | REJECT:windows-only |  | LilMGenius_show-me-the-env_02 | feat: publish win-hooks as an npm CLI (npx win-hooks) |
| ab2b93609a | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(channels): installation instructions had competing owners |
| acf704d193 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | feat(hermes): environment boundaries lacked support evidence |
| ae0adede6f | 2026-12-03 | CODE | REJECT:windows-only |  | LilMGenius_show-me-the-env_02 | test(win-hooks): no test here proved CASE-28 |
| ae6dcc5fd0 | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(distribution): candidate installs had no clean-guest proof |
| af97e42a7b | 2026-11-03 | CODE | REF service-manager-shell-environment #81 |  | coordinator | fix(path): POSIX launch contexts were conflated |
| b1a2c86c06 | 2026-11-04 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | ci(verify): every push queued a macOS job the account cannot afford |
| b1ea85bcb0 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | feat(load): restores did not reconcile an owned state difference |
| b30b59c8d0 | 2026-11-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(skills): the load skill had no undo or blocked-action guidance |
| b31670076d | 2026-11-06 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(claims): completion marks named no evidence that drives the CLI |
| b501edb8a7 | 2026-11-06 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(skills): the contribute skill checked the engine with genv --help |
| b5b9624675 | 2026-11-03 | CODE | REJECT:product-specific PowerShell startup | pwsh-nonexistent-home-startup | coordinator | fix(save): two save tests failed on macOS and Linux runners |
| b639fcbf55 | 2026-11-30 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_02 | refactor(openness): name clean guests by role, cite receipts by id |
| b75fd22ff6 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | chore(floor): the agent contract and commit checks drifted from repokit |
| b772ed1048 | 2026-11-03 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(packaging): native delivery lacked a clean-host proof |
| b9714e52b2 | 2026-11-27 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(launchers): a POSIX table of CPA account limits and tickets |
| ba59f42327 | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(cli): environment commands followed different execution paths |
| bc82103e50 | 2026-12-07 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(contract): codex drift checks stopped at Windows Update |
| bf3ce85ff4 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(git): a clean Windows load stopped because git had no version |
| bf556143c4 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(gh): GitHub CLI could only be detected, so a load left it out |
| c01da6e84a | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(qa): the quickstart failed on Linux where Codex was missing |
| c0364563df | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(architecture): language and shell choices lacked measurements |
| c2d90d11c6 | 2026-08-20 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs: give win-hooks one sentence, and one place that owns it |
| c4f735da0f | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | fix(distribution): assembly failed under the CI runner's Node 22 |
| c5ad45256e | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(adapters): a failed detection probe read as an absent tool |
| c6d390329f | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | fix(queue): a relaunch pinned to its cut work started from main instead |
| c6ddcaa1de | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | perf(environment): end-to-end setup speed was unmeasured |
| c7e73107dd | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(qa): the quickstart's Codex stand-in read as a foreign install |
| c7e8b28680 | 2026-11-03 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_02 | chore(repo): start show-me-the-env from the product half of vibeghost |
| c96526cf25 | 2026-12-04 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | chore(release): v0.96.5 |
| ca4a09e791 | 2026-07-10 | CODE | REJECT:windows-only |  | LilMGenius_show-me-the-env_02 | Make win-hooks usable from Codex on Windows |
| ca5e47a714 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(proxy): updates did not reconcile persistent launch routes |
| cbf2deac23 | 2026-11-04 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | ci(workflows): jobs had no runner while hosted minutes were blocked |
| cdd7cffaed | 2026-11-03 | CODE | REF ubuntu-cloud-node-missing-libatomic #80 |  | coordinator | fix(packaging): the Linux binary could not start on a clean Ubuntu guest |
| ce6f6ef4ab | 2026-12-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(win-hooks): this repository could not serve the win-hooks plugin |
| d24a36995f | 2026-11-04 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_02 | refactor(adapters): adapters exported helpers nothing imported |
| d301fdc599 | 2026-07-21 | DOCS | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs: align the README pitch with dual-host (Claude Code / Codex) support |
| d34267d6e6 | 2026-08-19 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_02 | refactor!: rebuild win-hooks as a single Node engine |
| d47a59a058 | 2026-11-06 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | test(load): the fake gpg called touch on a PATH holding only gpg |
| d47fecd6ff | 2026-11-04 | CODE | COVERED-NOT-CITED umask-private-file-group-writable | cluster member, not cited | coordinator | fix(path): a fresh ~/.config left group-writable broke user services |
| d769ca95a9 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | test(qa): a failed quickstart step hid which action failed |
| d7ed16a183 | 2026-11-03 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(inventory): a linked temp home read user tools as system ones |
| d8163fa513 | 2026-12-07 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | ci(macos): public macOS checks lost their weekly run |
| d90f79aa7c | 2026-12-06 | DUP | DUP | ecfdd81600 | patch-id | docs(contract): name the programs a profile keeps running |
| d911abe8e8 | 2026-11-04 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | test(prerequisites): selected routes lacked clean-guest proof |
| da2a536ed9 | 2026-12-06 | DOCS | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | fix(queue): document routing for runs that need a named model |
| da661424e8 | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(architecture): language migration lacked measured justification |
| da7b97f93e | 2026-12-07 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(install): register agenv from a checkout and verify by route |
| ddf3c8d7d6 | 2026-11-04 | CODE | REJECT:ui-only |  | LilMGenius_show-me-the-env_02 | feat(ui): environment actions required terminal knowledge |
| df3294d084 | 2026-11-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(support): G's adapter cells did not say when they were recorded |
| dfab3f31b4 | 2026-12-02 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(quota): a guard warns before the proxy's Claude accounts run dry |
| e3f1fce8af | 2026-12-04 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(readme): install, skills and support sat buried in internal history |
| e8e2a95485 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(contribute): capability gaps lacked a safe contribution path |
| eb1fb8b0ae | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(plan): environment changes lacked reproducible plans |
| eb5907ac96 | 2026-11-27 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(launchers): a Desktop restart clears CPA's in-memory cooldowns |
| ecfdd81600 | 2026-12-05 | DOCS | REJECT:no-platform-mechanism |  | LilMGenius_show-me-the-env_02 | docs(contract): name the programs a profile keeps running |
| ed539ff056 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(support): clean-guest installs were still marked unverified |
| ee0ce7d710 | 2026-12-04 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | feat(release): versions never reached npm, so npx could not run agenv |
| ee15babee9 | 2026-12-06 | CODE | REJECT:test-only |  | LilMGenius_show-me-the-env_02 | fix(test): keep-running test held absolute home paths |
| ee9e592e83 | 2026-12-07 | CODE | REJECT:release-ci |  | LilMGenius_show-me-the-env_02 | chore(release): v0.105.9 |
| eec3ec74da | 2026-09-01 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat: delete the pre-descriptor wrappers the map replaced (CASE-34) |
| ef5a1f2cc7 | 2026-11-03 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(schema): environment actions lacked a typed boundary |
| f1346a3313 | 2026-11-04 | CODE | NEW setsid-escapes-process-group-cleanup #83 |  | coordinator | fix(runtime): a deadline left part of a growing process tree running |
| f4d8ca6689 | 2026-12-07 | CODE | REJECT:refactor |  | LilMGenius_show-me-the-env_02 | chore(docs): the web-chat guide lacked a checked full copy |
| f55d210efe | 2026-12-06 | CODE | COVERED setsid-escapes-process-group-cleanup | cluster member, not cited | coordinator | fix(runtime): Linux deadlines missed late detached descendants |
| f570d47c2a | 2026-12-01 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(verify): fail a local plugin checkout behind its release |
| f6e90729d4 | 2026-12-03 | CODE | REJECT:docs-only |  | LilMGenius_show-me-the-env_02 | docs(release): release bodies had no stored bullets to render |
| faedd2462a | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | feat(terminals): session tools lacked platform-aware recommendations |
| fb1aa769cd | 2026-12-07 | DUP | DUP | bc82103e50 | patch-id | docs(contract): codex drift checks stopped at Windows Update |
| fdd175ab91 | 2026-11-04 | CODE | REJECT:repo-specific |  | LilMGenius_show-me-the-env_02 | fix(cli): Ctrl+C killed a load mid-step instead of cancelling it |

## Pull requests and issues

Totals: 0 rows; .

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|

