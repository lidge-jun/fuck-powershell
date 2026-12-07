# 2026-12-07 — OS re-audit of the pre-schema cases

Owner request: before the corpus moved to `cases/<os>/<category>/`, re-decide the OS of every case written before the
platform schema (all of them read as Windows-only by default) from its own evidence. Ten re-audit lanes covered the
207 cases by category, then a coordinator pass. A case gained macOS or Linux only with a cited source or a run
reproduced on macOS 26.6.2 arm64 (recorded as `first-party probe 2026-12-07` in `verified_on`); otherwise it kept
Windows and the note says why.

Coordinator change: git-symlink-checkout-plain-file stays Windows-only. Its macOS probe only fails after forcing
`core.symlinks=false`; the landmine is Git for Windows defaulting to it, which macOS does not share.

| case | old os | new os | evidence | note |
|---|---|---|---|---|
| actions-default-shell | windows | windows | - | Windows Actions defaults to PowerShell. |
| altgr-reports-as-ctrl-alt | windows | windows | - | Windows AltGr Ctrl+Alt representation |
| ancestor-watch-child-churn | windows | windows | - | Parent directory notification behavior is documented as Windows-specific; no matching non-Windows observation. |
| appcontainer-derived-sid-unregistered | windows | windows | - | AppContainer profile and SID are Windows APIs. |
| appcontainer-missing-localappdata | windows | windows | - | AppContainer and LOCALAPPDATA are Windows-specific. |
| aside-sync-resources-outlive-isolate-file | windows | windows | - | Timer and socket ownership may generalize; the cited failure is Windows only. |
| async-child-holds-dir-after-stop | windows | windows | - | Windows mandatory delete sharing and icacls cause this failure; POSIX behavior differs. |
| atomic-rename-loses-to-scanner | windows | windows | - | Windows share-delete denial is the reported mechanism. |
| autocrlf-invalid-pnpm-patch | windows | windows | - | No OS-specific evidence for the pnpm patch failure outside Windows. |
| autocrlf-shebang-cr | windows | windows,macos,linux | first-party probe: d=$(mktemp -d); printf '#!/bin/sh\r\nprintf ok\n' > "$d/crlf"; chmod +x "$d/crlf"; "$d/crlf"; result=$?; printf 'exit=%s\n' "$result"; rm "$d/crlf"; rmdir "$d" ; https://github.com/ | macOS observed; Linux container incident reported |
| backslash-quote-ends-span | windows | windows | - | Windows PowerShell 5.1 and native command-line rebuilding. |
| basename-split-slash-only | windows | windows,macos,linux | https://nodejs.org/api/path.html#windows-vs-posix | POSIX host processing Windows client paths; macOS first-party probe recorded in case |
| bash-on-path-may-be-wsl | windows | windows | - | WSL launcher and Windows path translation |
| bigint-file-identity-on-windows | windows | windows | - | The reported Bun file-ID precision failure is Windows-specific; no equivalent OS evidence. |
| bom-less-ps1-cp949 | windows | windows | - | Windows PowerShell 5.1 ANSI script decoding. |
| bomless-bat-oem-codepage | windows | windows | - | Windows cmd OEM code page and batch BOM behavior. |
| bun-npm-placeholder-exit-216 | windows | windows | - | The described exit 216 and dialog concern a Windows executable. |
| bun-ps-windowstyle-argv | windows | windows | - | Windows Bun spawning powershell.exe. |
| bun-windows-child-inherits-listener | windows | windows | - | The reported listener inheritance behavior is Windows-specific; no equivalent OS evidence. |
| bun-windows-deleted-env-stale | windows | windows | - | The reported stale Bun environment lookup was observed on Windows only. |
| bun-windows-exit-code-truncation | windows | windows | - | Windows sc.exe and Bun-specific report; no same failure evidenced elsewhere. |
| bun-windows-numeric-exclusive-open-enoent | windows | windows | - | The reported numeric open flag behavior is Windows-specific; no equivalent OS evidence. |
| bun-windows-unref-drain-timer | windows | windows | - | The cited unref drain failures are Windows only; other platforms unestablished. |
| caller-picks-interpreter-not-shebang | windows | windows,macos | first-party probe: node -e 'const fs=require("fs"),os=require("os"),p=require("path"),cp=require("child_process");const d=fs.mkdtempSync(p.join(os.tmpdir(),"fpm audit "));const f=p.join(d,"hook.py");f | The explicit Node interpreter selects JavaScript despite the bash shebang on macOS as well. |
| canonicalize-verbatim-path | windows | windows | - | Windows verbatim path syntax is specific to Windows. |
| child-env-missing-systemroot | windows | windows | - | SystemRoot and Windows process initialization are Windows-specific. |
| cmd-bom-displaces-label | windows | windows | - | Windows cmd label parsing. |
| cmd-c-newline-not-separator | windows | windows | - | cmd.exe /c newline handling. |
| cmd-command-not-found-exit-9009 | windows | windows | - | cmd.exe and exit 9009 are Windows-specific. |
| cmd-date-parentheses-break-block | windows | windows | - | cmd block percent expansion |
| cmd-lf-drops-first-byte | windows | windows | - | Windows cmd batch line handling. |
| cmd-posix-env-prefix | windows | windows | - | cmd.exe does not support POSIX environment prefixes. |
| cmd-rem-substitutes-parameters | windows | windows | - | cmd batch parameter substitution |
| cmd-shim-reparses-argv | windows | windows | - | Windows .cmd shim parsing by cmd.exe. |
| cmd-star-ignores-shift | windows | windows | - | Windows batch %* and shift semantics. |
| cmd-start-ampersand-splits | windows | windows | - | Windows cmd /c start parsing. |
| cmd-unc-cwd-not-supported | windows | windows | - | cmd.exe UNC current-directory restriction is Windows-specific. |
| command-v-noop | windows | windows | - | PowerShell command resolution; no non-Windows observation |
| config-string-eats-windows-path | windows | windows | - | Windows path separators in loose config |
| convertto-json-depth-two | windows | windows | - | No non-Windows observation of PowerShell serialization |
| create-no-window-conhost-job-limit | windows | windows | - | Conhost and Windows Job Object limits are Windows mechanisms. |
| createprocess-blocks-node-event-loop | windows | windows | - | Slow process launch may occur elsewhere; no comparable non-Windows incident is established. |
| createprocess-cmdline-32767 | windows | windows | - | Win32 CreateProcessW limit and error 206. |
| culture-comma-decimal-cast | windows | windows | - | No non-Windows observation of PowerShell casts |
| curl-alias | windows | windows | - | Windows PowerShell 5.1 alias |
| cwd-locked-cannot-unlink | windows | windows | - | The Windows cwd handle prevents deletion; the case states POSIX permits it. |
| detached-child-console-windows | windows | windows | - | The detached Windows console allocation mechanism is Windows specific. |
| detached-powershell-exits-success-without-command | windows | windows | - | Report concerns Windows PowerShell 5.1 detached launch. |
| dev-null-redirect | windows | windows | - | The failure is the absence of the POSIX null device on Windows. |
| dollar-backslash-vars | windows | windows | - | PowerShell interpolation; no evidence of same behavior on other OS. |
| dot-sh-association-exits-zero | windows | windows | - | Windows file association behavior is Windows-specific. |
| dq-regex-interpolates | windows | windows | - | PowerShell regex interpolation; no non-Windows observation. |
| dynamic-import-needs-file-url | windows | windows | - | The unsupported drive-letter URL scheme is specific to Windows paths. |
| electron-gui-cli-missing-console-stdin | windows | windows | - | The report concerns the Windows Electron GUI subsystem and console input. |
| encodedcommand-clixml-stderr-pipe | windows | windows | - | The incident uses Windows PowerShell 5.1 and its CLIXML behavior. |
| english-and-not-separator | windows | windows | - | PowerShell parsing; no non-Windows observation. |
| env-domain-principal | windows | windows | - | Windows domain identities and icacls are Windows-specific. |
| env-path-vs-PATH-casing | windows | windows | - | The collision depends on Windows case-insensitive environment names. |
| envpath-pollutes-user | windows | windows | - | Windows registry user and machine PATH merge is Windows-specific. |
| esm-is-main-file-url | windows | windows,macos | first-party probe: node -e 'const fs=require("fs"),os=require("os"),p=require("path"),cp=require("child_process");const d=fs.mkdtempSync(p.join(os.tmpdir(),"fpm audit "));const f=p.join(d,"main.mjs"); | On macOS a space in the script path makes the concatenated file URL differ because import.meta.url percent-encodes it; plain POSIX paths without special characters can still match. |
| execution-policy-file-block | windows | windows | - | Windows execution policy and downloaded file marking are the reported mechanism. |
| exit-code-vs-dollar-q | windows | windows | - | No OS-specific evidence for the described failure outside Windows; keep pending verification. |
| explorer-exits-one | windows | windows | - | Explorer.exe shell handoff is Windows-specific. |
| explorer-forward-slash-switch | windows | windows | - | Explorer command-line parsing is Windows-specific. |
| file-symlink-needs-privilege | windows | windows | - | The specific symlink privilege or Developer Mode restriction is Windows-specific. |
| file-url-encodes-backslash | windows | windows | - | Windows drive and backslash URL construction. |
| file-url-pathname-drive-slash | windows | windows | - | Windows drive pathname has a leading slash. |
| fsync-readonly-handle-eperm | windows | windows | - | Windows-specific readonly flush failure; case contrasts POSIX. |
| get-command-where-disagree | windows | windows | - | Windows PATHEXT and cmd reparse |
| get-content-scalar-collapse | windows | windows | - | Pipeline unrolling could apply to pwsh elsewhere, but no OS-specific evidence was found. |
| git-bash-msystem-path-mismatch | windows | windows | - | Git for Windows MSYSTEM/PATH interop. |
| git-bash-text-mode-hides-crlf | windows | windows | - | Git for Windows text-mode conversion; Linux is the comparison. |
| git-merge-driver-sh-escapes | windows | windows | - | Windows paths and WindowsApps alias; Unix equivalent not established. |
| git-ssh-command-windows-key-path | windows | windows,macos | first-party probe: GIT_SSH_COMMAND='printf "<%s>\n" -i /tmp/key with space >&2; false' GIT_SSH_VARIANT=ssh git ls-remote ssh://example.invalid/repo | Same shell splitting or interpretation on macOS; Windows-specific details differ. |
| git-symlink-checkout-plain-file | windows | windows | first-party probe: d=$(mktemp -d); git init -q "$d/src"; git -C "$d/src" config user.name probe; git -C "$d/src" config user.email probe@example.invalid; printf x > "$d/src/target.txt"; ln -s target.t | kept Windows: macOS repro needs core.symlinks=false forced; Windows defaults to it |
| git-windows-global-config-nul | windows | windows | - | Windows NUL device semantics. |
| git-worktree-remove-junction | windows | windows | - | Windows junction removal. |
| gnu-tar-windows-drive-colon | windows | windows | - | Windows drive colon interpreted by tar. |
| homedir-escapes-test-sandbox | windows | windows | - | Windows effective home precedence differs from POSIX fixture. |
| icacls-grant-retains-other-explicit-aces | windows | windows | - | Windows ACL and icacls semantics. |
| icacls-inheritance-r-empty-dacl | windows | windows | - | Windows DACL and icacls semantics. |
| if-nativecmd-truthiness | windows | windows | - | PowerShell expression semantics may extend beyond Windows, but no OS-specific reproduction found. |
| irm-iex-kills-host | windows | windows | - | No OS-specific evidence found for the interactive host failure beyond Windows. |
| join-semicolon-splits-startprocess | windows | windows | - | Windows elevation and PowerShell launcher; no non-Windows observation. |
| junction-empty-print-name | windows | windows | - | Windows junction reparse point behavior. |
| kill-hits-one-pid-or-the-whole-tree | windows | windows | - | Case concerns Windows taskkill and TerminateProcess; POSIX is a control. |
| killed-child-null-signal | windows | windows | - | Null signal metadata is the Windows-specific behavior; POSIX is a control. |
| killed-run-contaminates-next-run | windows | windows | - | The observed held-directory EPERM depends on Windows locking; surviving children alone do not establish the same failure elsewhere. |
| known-folder-empty-not-error | windows | windows | - | Windows known folder API. |
| lf-pure-transform-mixes-eol | windows | windows,macos | first-party probe: node -e 'const a="a=1\r\nb=2\r\n".split("\n");a.splice(1,0,"injected=true");console.log(JSON.stringify(a.join("\n")))' | macOS observed |
| localized-cli-output-parsing | windows | windows | - | Windows schtasks and sc localization |
| max-path-260 | windows | windows | - | Windows MAX_PATH and long path configuration. |
| msys-openssh-windows-paths | windows | windows | - | Git for Windows MSYS and native Windows path interop. |
| msys-path-to-native-process | windows | windows | - | MSYS paths passed to native Windows processes. |
| msys-rewrites-slash-args | windows | windows | - | MSYS Windows argument conversion. |
| native-realpath-removable-drive-enoent | windows | windows | - | Only Windows removable-drive behavior is reported; no evidence for another OS. |
| native-stderr-errorrecord | windows | windows | - | The reported ErrorRecord wrapping is specific to Windows PowerShell 5.1. |
| ne-filters-instead-of-compares | windows | windows | - | Collection filtering could apply to pwsh elsewhere, but no OS-specific evidence was found. |
| node-access-x-ok-windows | windows | windows | - | Windows lacks POSIX execute-bit check. |
| node-path-host-delimiter | windows | windows,macos,linux | first-party probe: node -e 'const p=require("node:path"); console.log(JSON.stringify({host:p.delimiter,windows:p.win32.delimiter,split:"C:\\a;C:\\b".split(p.delimiter)}))'; https://github.com/lidge-ju | Same host delimiter mismatch reproduced on macOS and reported on WSL/Linux. |
| node-pty-conpty-term-not-set | windows | windows | - | Windows ConPTY backend differs from Unix. |
| node-pty-failed-conpty-double-close | windows | windows | - | ConPTY backend and heap failure are Windows-specific. |
| node-pty-windows-pid-deferred | windows | windows | - | Windows node-pty process creation behavior. |
| node-watch-conpty-helper-ipc | windows | windows | - | The collision concerns the Windows ConPTY node-pty helpers. |
| node-windows-no-nofollow-flag | windows | windows | - | Node Windows missing flag; no evidence of the same omission elsewhere. |
| npm-global-install-is-only-shims | windows | windows | - | Windows npm shims and exe-only lookup |
| npm-ps1-not-comspec | windows | windows | - | Windows .ps1 shim and ComSpec |
| npm-script-runs-under-cmd | windows | windows | - | The reported npm shell is Windows cmd.exe. |
| ntfs-atime-disabled-by-default | windows | windows | - | NTFS default is Windows-specific; cited test passes on macOS and Linux. |
| openssh-cmd-probe-trailing-quote | windows | windows | - | Windows OpenSSH cmd probe. |
| openssh-config-acl-rejected | windows | windows | - | Windows inherited security descriptor and OpenSSH DACL checking are specific to Windows. |
| openssh-proxycommand-no-shell | windows | windows | - | Windows OpenSSH CreateProcess argument parsing. |
| openssh-session-job-kills-background | windows | windows | - | The incident concerns the Windows OpenSSH session Job Object. |
| optional-vbscript-wsh-launcher | windows | windows | - | Windows Script Host and the optional VBScript engine are Windows-specific. |
| oss-native-arg-quoting | windows | windows | - | Legacy PowerShell argument rebuilding; non-Windows occurrence not established. |
| oss-outfile-bom | windows | windows | - | Windows PowerShell 5.1 Out-File default. |
| out-string-multiplies-stderr | windows | windows | - | The observed formatting depends on Windows PowerShell 5.1 stderr wrapping. |
| path-case-sensitive-map | windows | windows,macos | first-party probe: python3 -c 'import tempfile,pathlib; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); (p/"Example").write_text("x"); print("same_file:", (p/"Example").samefile(p/"example")) | macOS case-insensitive volume also creates distinct string keys for one file. |
| path-colon-not-delimiter | windows | windows | - | Colon delimiter is valid on POSIX; the stated failure is Windows-specific. |
| path-dot-hijacks-bare-npm | windows | windows,macos,linux | first-party probe: python3 -c 'import tempfile,pathlib,os,subprocess; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); f=p/"npm"; f.write_text("#!/bin/sh\nprintf repo-npm"); f.chmod(0o755); pr | Relative PATH entry resolves executable in current directory on macOS and documented Linux. |
| path-unmatched-quote-swallows | windows | windows | - | Unmatched quotes are a Windows PATH parsing issue in the reported resolver. |
| pathext-bare-name-enoent | windows | windows | - | PATHEXT and Windows shebang execution differ from POSIX. |
| pathext-exe-beats-cmd | windows | windows | - | PATHEXT extension preference is Windows-specific. |
| perl-alarm-raw-wait-status | windows | windows | - | Cygwin raw wait-status symptom is Windows-specific; macOS is a control. |
| piped-iex-drops-params | windows | windows | - | PowerShell Invoke-Expression binding; no non-Windows observation. |
| powershell-cold-module-autoload-timeout | windows | windows | - | The incident concerns Windows ACL inspection and its PowerShell module discovery. |
| powershell-direct-no-interactive-desktop | windows | windows | - | PowerShell Direct and the Windows desktop logon context are Windows specific. |
| powershell-nullstring-file-replace | windows | windows | - | PowerShell 5.1 and Windows File.Replace behavior. |
| prepended-text-displaces-utf8-bom | windows | windows,macos | first-party probe: bun -e 'try { Bun.TOML.parse("a = 1\n" + "\uFEFF" + "b = 2\n"); console.log("accepted") } catch(e) { console.log(e.name, e.message) }' | macOS observed |
| process-exit-fastfail-0xc0000409 | windows | windows | - | Fastfail status is Windows-specific; other systems are controls. |
| prose-as-unknown-flags | windows | windows | - | Windows PowerShell native argv rebuilding; non-Windows occurrence not established. |
| proxyserver-per-scheme | windows | windows | - | Windows registry ProxyServer parsing is Windows-specific. |
| ps-file-extension-dispatch | windows | windows | - | Windows powershell -File dispatch; Unix pwsh behavior not established. |
| ps-quoted-path-is-expression | windows | windows | - | PowerShell versus cmd.exe dispatch; no non-Windows observation. |
| ps51-no-and-and | windows | windows | - | Windows PowerShell 5.1 lacks the PowerShell 7 operators. |
| ps51-vs-7-split | windows | windows | - | The case compares Windows PowerShell 5.1 with PowerShell 7. |
| pwsh-leaks-lastexitcode | windows | windows,macos,linux | https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#exit-codes-and-error-action-preference ; https://github.com/github/docs/blob/main/data/reusables/actions/supported-sh | GitHub documents pwsh for all OS and appends the exit-code check; unobserved on macOS/Linux. |
| python-isolated-mode-ignores-utf8-env | windows | windows,macos | first-party probe: PYTHONUTF8=1 python3 -c 'import sys; print(sys.flags.utf8_mode)' && PYTHONUTF8=1 python3 -I -c 'import sys; print(sys.flags.utf8_mode)' && PYTHONUTF8=1 python3 -X utf8 -I -c 'import | macOS observed |
| python-subprocess-locale-encoding | windows | windows | - | Case specifically concerns Windows ANSI code pages; no same failure established on another OS. |
| python-textio-newline-translation | windows | windows | - | POSIX writes LF unchanged; the reported extra CR is Windows-specific. |
| read-sharing-violation-during-replace | windows | windows | - | Win32 handle sharing and delete-pending errors are Windows-specific. |
| readonly-destination-blocks-atomic-replace | windows | windows | - | Windows read-only file attribute blocks replacement in the report. |
| recursive-mkdir-drive-root-eperm | windows | windows | - | Windows drive-root recursive mkdir behavior has no supported non-Windows equivalent. |
| redirected-ps-output-mojibake | windows | windows | - | Windows PowerShell 5.1 console code page. |
| reserved-dos-device-names | windows | windows | - | DOS device namespace is Windows-specific. |
| return-does-not-mean-return | windows | windows | - | Function output semantics could apply to pwsh elsewhere, but no OS-specific evidence was found. |
| run-registry-command-260-limit | windows | windows | - | Windows registry Run command length is Windows-specific. |
| rust-append-handle-cannot-truncate | windows | windows | - | Windows append handle lacks FILE_WRITE_DATA; no evidence of the same handle semantics elsewhere. |
| rust-msvc-runtime-missing | windows | windows | - | The missing MSVC runtime dependency concerns Windows binaries. |
| sandbox-home-does-not-isolate-registry | windows | windows | - | Windows user PATH registry persists outside redirected home. |
| sc-exe-error-on-stdout | windows | windows | - | The diagnostic concerns Windows sc.exe service control. |
| scheduled-console-host-allocates-console | windows | windows | - | Task Scheduler console allocation and Windows manifest behavior are Windows specific. |
| scheduled-task-battery-defaults | windows | windows | - | The cited battery default is Windows Task Scheduler behavior. |
| scheduled-task-default-below-normal-priority | windows | windows | - | The priority default is Windows Task Scheduler behavior. |
| scheduler-registration-view-lags | windows | windows | - | The reported registration visibility issue concerns Windows Task Scheduler. |
| schtasks-unscoped-logon-trigger | windows | windows | - | The unscoped trigger and registration permissions concern Windows Task Scheduler. |
| schtasks-xml-output-encoding | windows | windows | - | Windows Task Scheduler schtasks encoding. |
| session-path-stale | windows | windows | - | The reported persistence and refresh mechanism is the Windows registry; non-Windows persistence not established. |
| shell-true-fallback-injects | windows | windows,macos | first-party probe: node -e 'const {spawnSync}=require("node:child_process"); const r=spawnSync("printf",["%s", "hello; printf INJECTED"],{shell:true,encoding:"utf8"}); console.log(JSON.stringify({stdo | Same shell splitting or interpretation on macOS; Windows-specific details differ. |
| spawn-npm-enoent-einval | windows | windows | - | Windows CreateProcess and cmd shims |
| split-n-leaves-cr | windows | windows,macos | first-party probe: node -e 'const a="BEGIN\r\nbody\r\nEND\r\n".split("\n");console.log(JSON.stringify(a[0]),a[0]==="BEGIN")' | macOS observed |
| start-process-no-lastexitcode | windows | windows | - | Cmdlet behavior may extend beyond Windows; no OS-specific evidence found. |
| start-process-null-exitcode | windows | windows | - | Reported Windows PowerShell and elevation behavior; no supported non-Windows occurrence found. |
| startup-artifact-is-not-a-process | windows | windows | - | Startup folder and Task Scheduler behavior is Windows-specific. |
| strictmode-missing-property | windows | windows | - | StrictMode property behavior could apply to pwsh elsewhere, but no OS-specific evidence was found. |
| tcp-tcb-survives-listener | windows | windows | - | TIME_WAIT is general TCP but the case hinges on Windows socket reuse and TCB deletion. |
| tee-object-utf16 | windows | windows | - | Windows PowerShell 5.1 Tee-Object default. |
| test-budget-sized-from-local-timing | windows | windows | - | Timeouts and teardown can generalize; the cited measurements and incident are Windows-specific. |
| test-path-trailing-whitespace | windows | windows | - | PowerShell Test-Path whitespace treatment is the reported mechanism; no non-Windows evidence. |
| timeout-is-not-a-command-wrapper | windows | windows | - | Windows timeout executable |
| unlink-while-open-ebusy | windows | windows | - | Windows open-handle sharing prevents unlink or rename; POSIX behavior differs. |
| unquoted-run-executable-path | windows | windows | - | Windows Run entry and executable path resolution. |
| unused-loopback-connect-times-out | windows | windows | - | Windows loopback filtering incident; no evidence of the same failure on another OS. |
| utf8-bom-still-breaks-grep | windows | windows | - | Windows PowerShell 5.1 Out-File behavior and unavailable parameter. |
| versioned-task-action-standard-token | windows | windows | - | Task Scheduler and Windows token DACLs are Windows-specific. |
| win-openssh-channel-descendant-delay | windows | windows | - | The reported channel lifetime despite redirected streams is Windows OpenSSH specific. |
| windows-af-unix-missed-close | windows | windows | - | The cited missed-close report concerns Windows AF_UNIX. |
| windows-case-sensitive-directory-lowercase | windows | windows | - | The reported unconditional lowercasing is in the Windows-specific path; no equivalent non-Windows failure established. |
| windows-deleted-watch-repeats | windows | windows | - | Repeated removal notifications are reported on Windows only. |
| windows-dotdot-reparse-lexical | windows | windows | - | The failure is Windows lexical normalization across reparse points; POSIX behavior differs. |
| windows-excluded-tcp-port-ranges | windows | windows | - | The cited excluded TCP port mechanism is Windows-specific. |
| windows-fast-pid-reuse | windows | windows | - | PID reuse is portable in principle; the reported rapid recovery-test collision lacks non-Windows evidence. |
| windows-filename-forbidden-characters | windows | windows | - | The question mark is forbidden by Windows naming rules but permitted on typical POSIX filesystems. |
| windows-load-average-always-zero | windows | windows | - | The zero load average is the documented Windows Node behavior. |
| windows-openssh-profile-home | windows | windows | - | The mismatch uses Windows OpenSSH account-profile and registry behavior. |
| windows-orphan-parent-pid-stale | windows | windows | - | The stale parent PID behavior described is Windows specific; POSIX reparenting differs. |
| windows-pipes-cannot-use-posix-poll | windows | windows | - | The documented limitation concerns Windows pipe handles and POSIX poll. |
| windows-posix-mode-does-not-secure-acl | windows | windows | - | The failure concerns Windows DACLs and POSIX mode mapping. |
| windows-rooted-path-current-drive | windows | windows | - | Rooted paths depend on a Windows current drive. |
| windows-sigterm-skips-handler | windows | windows | - | Windows forced termination is the failure; POSIX is a control. |
| windows-socket-reset-discards-replies | windows | windows | - | The source contrasts Windows reply loss with successful Linux delivery. |
| windows-temp-ignores-tmpdir | windows | windows | - | The cited Node temp selection differs on non-Windows systems. |
| windows-unix-socket-lstat-eacces | windows | windows | - | The measured metadata failure concerns Windows AF_UNIX reparse points. |
| windows-utf8-bom-json-parse | windows | windows,macos | first-party probe: node -e 'const s=Buffer.from("efbbbf7b2261223a317d","hex").toString("utf8");try{JSON.parse(s)}catch(e){console.log(e.name)};console.log(JSON.stringify(JSON.parse(s.replace(/^\uFEFF/ | macOS observed |
| windowsapps-alias-eperm | windows | windows | - | The failure involves WindowsApps and CreateProcess. |
| windowsapps-python3-stub-needs-probe | windows | windows | - | The non-interpreter stub is a Windows Store app execution alias. |
| windowstyle-hidden-vs-windowshide | windows | windows | - | Windows console creation and window visibility. |
| winget-already-installed-nonzero | windows | windows | - | winget status is Windows-specific. |
| write-host-not-success-stream | windows | windows | - | Write-Host capture semantics could apply to pwsh elsewhere, but no OS-specific evidence was found. |
| wsh-bomless-vbs-codepage | windows | windows | - | Windows Script Host code page decoding. |
| wsl-custom-automount-root | windows | windows | - | The custom Windows drive mount configuration is WSL interop. |
| wsl-inherits-windows-path | windows | windows | - | The launcher rewrite crosses the WSL and Windows filesystem boundary. |
| wsl-inherits-windows-working-directory | windows | windows | - | The working-directory inheritance is a Windows-to-WSL launcher behavior. |
| wsl-unc-rejects-nt-acl | windows | windows | - | The failure is Windows ACL access to the WSL UNC provider. |
| wslenv-cross-boundary-env | windows | windows | - | The issue is environment propagation through Windows wsl.exe. |
| wslenv-shared-with-host | windows | windows | - | The detection error relies on WSLENV being present on the Windows host. |
| zip-entry-drive-letter-escapes | windows | windows | - | Win32 drive path extraction |
