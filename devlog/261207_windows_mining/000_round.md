# 2026-12-07 — Windows mining round (all owner repositories)

Lane FPX mined every Windows landmine fixed in goat-si/goat (all branches),
lidge-jun/opencodex (+ the LilMGenius fork's own commits), lidge-ai/ima2-gen (+ fork),
LilMGenius/show-me-the-env (including the absorbed win-hooks history) and LilMGenius/paperthin.
The completion criterion is the coverage ledger: one disposition row for every candidate
commit, zero undecided ([coverage.md](coverage.md)).

## Method

1. Inventory ([inventory.sh](inventory.sh)): every ref except refs/pull/*; Windows-only tokens
   matched in subject, body and diff content, generic tokens (HOME, symlink, BOM, shim...) in
   subject and body only, plus Windows-ish file paths. PR and issue titles/labels through
   [gh-listing.sh](gh-listing.sh). Fork-only commits: fork refs minus upstream refs.
2. Packets ([packets.mjs](packets.mjs)): patch-id dedupe onto the oldest copy, merge/docs/code
   class, matched diff lines; [chunk.mjs](chunk.mjs) splits them into 200-packet analyst chunks
   and attaches any disposition an earlier fp round already recorded for the SHA.
3. Analyst lanes (GPT-6.1 Terra, xhigh) gave every packet NEW / REF / COVERED / REJECT:<reason>.
   NEW proposals were clustered per mechanism and drafted; every draft was re-read against its
   diff by the coordinator, and every github citation was checked against the mirror (commit
   exists, file exists at that SHA, line range inside the file). REJECT rows whose subject reads
   like a Windows fix got a second, independent verdict.
4. [build-ledger.mjs](build-ledger.mjs) writes one ledger per source and fails on any undecided row;
   `bun scripts/check-coverage.mjs <repo> 261207_windows_mining` re-checks each.

## Batches

### Batch 1 — process and signals (8 cases)

| case | evidence |
|---|---|
| windows-sigterm-skips-handler | opencodex bf4eb12 (Windows shard 4/9 failed deterministically), ima2-gen ec74c67, 362b9ba; Node docs |
| killed-child-null-signal | opencodex 3f5530b |
| start-process-null-exitcode | opencodex d1ccd9f |
| child-env-missing-systemroot | opencodex 6703aba (Windows CI producer closed without a protocol line) |
| bun-windows-unref-drain-timer | opencodex 797dec1 (20-minute CI hang), 1ed2d70, bb4c4a4 |
| bun-windows-deleted-env-stale | opencodex 8ef6ad9 (CI run 37229867142, Bun 1.4.0) |
| bun-npm-placeholder-exit-216 | opencodex 21aed9f |
| ancestor-watch-child-churn | opencodex eea1454 |

Dropped after verification: show-me-the-env 2cadda6 ("a killed ssh.exe returns 0 on Windows").
The pre-fix code read `close`'s code directly; Node reports a child killed on Windows as code
null plus the signal (libuv terminates it with exit code 1), so the recorded 0 is not explained by
a Windows behavior the evidence shows. Ledger: REJECT:no-windows-mechanism with that note.


### Batch 2 — Task Scheduler, services, registry and startup (8 cases, 2 citations)

| case | evidence |
|---|---|
| schtasks-unscoped-logon-trigger | opencodex a297997 (fresh non-elevated install: Access is denied), 5d1c6bd; Microsoft LogonTrigger.UserId |
| scheduled-task-battery-defaults | show-me-the-env 4b47416, bc9beaa (task stayed Queued on an unplugged Hyper-V host); LilMGenius/ima2-gen fork 9a74570 |
| schtasks-xml-output-encoding | opencodex 52ec0a5 (CP936 host, U+FFFD in the account name), b14b741, 83a21cc |
| sc-exe-error-on-stdout | opencodex 1e6bd6d (service-lifecycle CI) |
| run-registry-command-260-limit | opencodex 13a76a3; Microsoft Run and RunOnce keys |
| proxyserver-per-scheme | opencodex d035cd6 |
| scheduler-registration-view-lags | opencodex d83a07c |
| unquoted-run-executable-path | opencodex b0b884b; CreateProcessW |

Citations added: redirected-ps-output-mojibake += opencodex 85a5706 (reg.exe output decoded as UTF-8:
same mechanism, a stock tool instead of PowerShell); caller-picks-interpreter-not-shebang += opencodex afb011f
(an extensionless shim backup went down the association path and opened in the user's editor).


### Batch 3 — PowerShell, cmd, Windows Script Host and winget (7 cases)

| case | evidence |
|---|---|
| powershell-cold-module-autoload-timeout | opencodex 7a8a107 (pairing CLI timed out at 30 s on hosted Windows runners) |
| powershell-direct-no-interactive-desktop | show-me-the-env 02db325 (WebView2 refused the window, 0x80070578) |
| encodedcommand-clixml-stderr-pipe | show-me-the-env 7d6236a (Cannot process the XML from the Error stream; writer blocked in ZwWriteFile) |
| cmd-date-parentheses-break-block | opencodex 8a3a776 (service wrapper aborted on every start with a parenthesized short date) |
| wsh-bomless-vbs-codepage | opencodex 77b966c |
| optional-vbscript-wsh-launcher | opencodex b6fd05c |
| winget-already-installed-nonzero | show-me-the-env 4e0cd11 (0x8A15002B for three runtimes on a clean guest) |


### Batch 4 — paths and filesystem (10 cases, 2 updated)

| case | evidence |
|---|---|
| windows-rooted-path-current-drive | opencodex 07161c5; goat 4499ef2, 43ea12e (Rust `has_root` vs `is_absolute`) |
| windows-dotdot-reparse-lexical | opencodex 9a61bd9 (measured: `..` normalized lexically across junctions) |
| windows-case-sensitive-directory-lowercase | opencodex faf946e |
| readonly-destination-blocks-atomic-replace | opencodex a72c522 (`catalog sync skipped: EPERM`) |
| read-sharing-violation-during-replace | goat 8aa49eb, baf9e23 (hosted-runner probe: ERROR_SHARING_VIOLATION, delete-pending ERROR_ACCESS_DENIED) |
| file-symlink-needs-privilege | opencodex a6de95a (four fixtures failed before their assertions), c3882214, 51857c9; goat 0863487 |
| git-symlink-checkout-plain-file | paperthin db1ffb0 |
| recursive-mkdir-drive-root-eperm | goat d5e6f69 |
| native-realpath-removable-drive-enoent | goat 916b5cc (exFAT USB drive) |
| windows-filename-forbidden-characters | opencodex e246b9d |

Updated: path-case-sensitive-map += opencodex 4dfc2d6, 5252744 (Log Guard: 22 Windows CI failures from 8.3
spellings) and ima2-gen 6e1ba16, 9f3a549; atomic-rename-loses-to-scanner: the "never retry a directory move"
line is now a qualified warning, with goat 40a1384 and opencodex 49a0231 as directory publishes that retry.


### Batch 5 — permissions, file APIs and environment (11 cases)

| case | evidence |
|---|---|
| windows-posix-mode-does-not-secure-acl | opencodex 007dbfd |
| icacls-grant-retains-other-explicit-aces | goat 860d0de (Windows test: an explicit Everyone grant survives inheritance removal + grant:r) |
| node-access-x-ok-windows | opencodex 88c4f15 (Windows CI expected a 0644 file to be non-executable) |
| node-windows-no-nofollow-flag | goat 781f41e |
| bun-windows-numeric-exclusive-open-enoent | opencodex 6188458 (ENOENT on O_WRONLY or O_CREAT or O_EXCL under Bun) |
| rust-append-handle-cannot-truncate | goat 4150381 |
| git-windows-global-config-nul | opencodex 9a15cf2 (Git for Windows 2.56: fatal: unable to access 'NUL') |
| git-worktree-remove-junction | goat fa42465, b84f15c |
| windows-temp-ignores-tmpdir | goat 689e609; Node os.tmpdir docs |
| sandbox-home-does-not-isolate-registry | opencodex 2d96107, a19511f (fake home's .local/bin landed on the real user PATH) |
| windows-deleted-watch-repeats | goat 20e5950 (worktree removal spun the server until it hung) |


### Batch 6 — encoding (6 cases)

| case | evidence |
|---|---|
| autocrlf-invalid-pnpm-patch | goat b4affab (ERR_PNPM_INVALID_PATCH; 132 CRLF lines in a patch before, 0 after); paperthin 13e6312 (normalized content digest) |
| git-bash-text-mode-hides-crlf | show-me-the-env b75fd22, 5599458 (CRLF message passed locally, failed on Linux CI) |
| prepended-text-displaces-utf8-bom | opencodex 583f5a2 (BOM moved to byte 58: Expected a key but found 0xEF) |
| windows-utf8-bom-json-parse | opencodex fc0f24a |
| python-isolated-mode-ignores-utf8-env | goat 88f1625 (Azure CLI launcher's -I ignores PYTHONUTF8) |
| powershell-nullstring-file-replace | goat 738c6fa (red/green run on a Windows host) |

paperthin 13e6312 (proposed as git-crlf-content-digest-mismatch) folded into autocrlf-invalid-pnpm-patch: same
mechanism, a hash instead of a patch parser as the byte-sensitive consumer.


### Batch 7 — MSYS, Git Bash and WSL interop (8 cases)

| case | evidence |
|---|---|
| git-bash-msystem-path-mismatch | show-me-the-env ede422f (Git 2.55.0.windows.5 died with 0xC0000005 starting git-receive-pack) |
| msys-path-to-native-process | goat 36ab02f (spawn makensis ENOENT from a /c/ GITHUB_PATH entry), 9260c1e, 520855b |
| gnu-tar-windows-drive-colon | show-me-the-env 9515672; goat eb8f6f4 |
| wsl-custom-automount-root | opencodex 1330dd6; goat 16d164c, 5bd96a4 |
| wsl-inherits-windows-path | opencodex 18cf843 |
| wsl-inherits-windows-working-directory | goat 6ce5f31 |
| wslenv-cross-boundary-env | goat 2598ce7 |
| msys-openssh-windows-paths | goat 374cbf0, 6401f7b, 56f553c (MSYS ssh: "invalid quotes", drive-letter Include read relative to ~/.ssh) |


### Batch 8 — processes, consoles and runtimes (11 cases)

| case | evidence |
|---|---|
| create-no-window-conhost-job-limit | goat 60a931e (sandboxed console died with STATUS_DLL_INIT_FAILED 0xC0000142) |
| detached-powershell-exits-success-without-command | goat 40a7908 (browser and Explorer reveal launches failed) |
| electron-gui-cli-missing-console-stdin | goat c0de6bd |
| createprocess-blocks-node-event-loop | goat e78a836 |
| windows-orphan-parent-pid-stale | goat ecb8ddd |
| windows-fast-pid-reuse | opencodex b9fb2c7 (hosted Windows dev batch 40824593871) |
| cmd-command-not-found-exit-9009 | goat 42ea7cf |
| windows-load-average-always-zero | goat d7bc3a2, d9db072 |
| appcontainer-derived-sid-unregistered | goat 23f865a (CreateProcessW with SECURITY_CAPABILITIES: os error 2) |
| appcontainer-missing-localappdata | goat 8cb485e (ERROR_ENVVAR_NOT_FOUND 203) |
| rust-msvc-runtime-missing | show-me-the-env 3929195 (native Rust floor printed nothing on a fresh Windows 11 VM) |


### Batch 9 — ConPTY, pipes and sockets (10 cases)

| case | evidence |
|---|---|
| node-pty-conpty-term-not-set | goat c14bcca |
| node-pty-windows-pid-deferred | goat b528a70 (restore Windows terminal startup after node-pty upgrade) |
| node-pty-failed-conpty-double-close | goat de452bf, de53d4b (server child died with STATUS_HEAP_CORRUPTION 0xC0000374) |
| node-watch-conpty-helper-ipc | goat b21f3b7 (node-pty 1.2.0-beta.15 helper crashes in watch mode) |
| windows-pipes-cannot-use-posix-poll | goat d7dcc1e |
| windows-af-unix-missed-close | goat 7785d9e (hang on a Windows test host) |
| windows-unix-socket-lstat-eacces | opencodex a16e380 (measured on Windows 11, Bun 1.3.14) |
| windows-socket-reset-discards-replies | goat f4b6593 (a test lost its one answer on a Windows test host) |
| windows-excluded-tcp-port-ranges | goat 6a4d24d, 12d329e (EACCES binding inside a Hyper-V/WinNAT excluded range) |
| unused-loopback-connect-times-out | opencodex fc0816c, 7750922, e04474b |


### Batch 10 — Windows OpenSSH, Git SSH and Explorer (7 cases)

| case | evidence |
|---|---|
| windows-openssh-profile-home | goat 9e7e90e, 0267cc6 (OpenSSH resolves the profile from the SID, not HOME or USERPROFILE) |
| openssh-config-acl-rejected | goat 5ed2857, e15c2e5 (Bad permissions on an included config; OpenSSH for Windows 9.5p2) |
| openssh-proxycommand-no-shell | goat 48309b1 |
| openssh-session-job-kills-background | goat 8ee94f9 |
| win-openssh-channel-descendant-delay | goat a423d35 (wrapped echo 2.6 s against 0.6 s) |
| git-ssh-command-windows-key-path | opencodex 59d6367 |
| explorer-forward-slash-switch | goat 2e8d70b, 617edab |


### Batch 11 — from Windows-titled PRs and issues (4 cases)

| case | evidence |
|---|---|
| openssh-cmd-probe-trailing-quote | opencodex issue 8972 (cmd /c echo %OS% returned Windows_NT" over Microsoft OpenSSH), PR 9015, 3d5fff9 |
| bun-windows-child-inherits-listener | opencodex issue 733 (dead proxy port still LISTENING until the tray stopped; Bun 1.3.14 and 1.4.0-canary), PR 752 |
| scheduled-task-default-below-normal-priority | opencodex issue 3634 (43 of 2,631 loopback probes timed out at 700 ms; task priority 7, Bun BelowNormal), PR 3638 |
| bun-windows-exit-code-truncation | opencodex issue 216 (execFileSync status 36 for sc.exe error 1060 on Bun 1.3.14), 6a4e9ce, 58f7009 |

Dropped after verification: opencodex PR 9002 / issue 9001 (Bun 1.4.4 fetch ECONNRESET against one Azure
endpoint): a runtime-version regression with no evidence that it is Windows-specific.
### Citations — verified REF rows and folds (108 citations, 41 cases)

Every analyst REF row (163, including audit changes) was re-verified by two read-only lanes against the case
text and the commit diff: 99 KEEP, 8 RETARGET to another existing case, 56 DROP (the commit does not show the
case's mechanism; recorded in the ledger as COVERED-NOT-CITED or COVERED). The 107 kept or retargeted commits,
plus opencodex 51857c9 (file-symlink-needs-privilege) and 772fc66 (windows-sigterm-skips-handler) from the
REJECT audit, are appended as commit URLs; one was already cited. Three folds add a paragraph and refs:
node-path-host-delimiter += goat d26917c, opencodex 5ea6375; tcp-tcb-survives-listener += goat 6df50a6
(SO_EXCLUSIVEADDRUSE guard).

Housekeeping: two commit URLs from an earlier round returned 404 on GitHub (opencodex 0e78e4d in
icacls-inheritance-r-empty-dacl, b1713b5 in tcp-tcb-survives-listener; dev-branch commits that were squashed
away). Both cases keep other live commit citations; the dead URLs are removed.


## Coverage

The per-source ledgers and the index are in [coverage.md](coverage.md): 11,771 candidate commits and 857
Windows-titled PRs/issues, every one with a disposition; `check-coverage.mjs` passes for all five sources.
