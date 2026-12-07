#!/usr/bin/env bash
# Candidate inventory for the 261207 macOS/Linux mining round (Lane FPM).
#   inventory.sh <mirror.git> <out-prefix>
# UPSTREAM_GLOB=refs/upstream/* (fork mode) lists only commits unreachable from upstream.
# Scope: every ref except refs/pull/* (PR heads duplicate the squash commits; PR titles are
# covered by gh-listing.sh). Same two-tier rule as the Windows round: STRONG tokens are
# macOS- or Linux-only and are matched in subject, body AND diff content; GENERIC tokens
# (signals, locale, arm64, symlink, daemon...) only in subject and body, because in diffs
# they match nearly every commit. Lockfiles and snapshots are excluded from diff matching.
set -euo pipefail
REPO="$1"; OUT="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; shift 2
MAC='darwin|macos|mac os|osx|launchd|launchctl|launchagent|launchdaemon|\.plist|plistbuddy|tccutil|\btcc\b|ktcc|tccd|codesign|notariz|notarytool|stapler|gatekeeper|quarantine|com\.apple\.|xattr|spctl|syspolicyd|keychain|secitem|sandbox-exec|seatbelt|apfs|/private/var|/private/tmp|/var/folders|rosetta|homebrew|/opt/homebrew|dyld|dylib|install_name_tool|fsevents|kqueue|spotlight|mdworker|mdfind|translocat|nsworkspace|cgevent|axisprocesstrusted|screencapturekit|cgpreflight|lsuielement|info\.plist|entitlement|hardened runtime|hdiutil|\.dmg|open -n|open -a|sw_vers|osascript|applescript|appleevent|login item|smappservice|xcrun|xcode-select|target_os = "macos"|platform === .darwin'
LINUX='systemd|systemctl|journalctl|loginctl|linger|xdg_|xdg-open|dbus|wayland|\bx11\b|xvfb|xdotool|xorg|inotify|max_user_watches|cgroup|\boom\b|oom_score|glibc|musl|alpine|apparmor|selinux|snapd|\bsnap\b|flatpak|appimage|libfuse|fusermount|/proc/|setsid|prctl|pdeathsig|sigchld|zombie|procfs|os-release|apt-get|dpkg|libsecret|gnome-keyring|kwallet|secret.service|pidfd|seccomp|bubblewrap|bwrap|unshare|/run/user|xdg_runtime_dir|target_os = "linux"|platform === .linux'
STRONG="$MAC|$LINUX"
GENERIC='arm64|aarch64|x86_64|\blang=|lc_all|locale|ulimit|emfile|too many open files|case-insensitive|case insensitive|sigterm|sigkill|sighup|sigpipe|minimal path|login shell|non-interactive shell|/bin/sh|posix|unix socket|socket path|sun_path|headless|steal.*focus|takes focus|focus steal|notification permission|eacces|umask|symlink|realpath|tmpdir|daemon|autostart|relaunch|setuid|sudo|file watch|fs\.watch|orphan|reparent|process group|pgid|killpg|nohup|linux|mac\b|apple'
EXCL=(':(exclude,glob)**/*.lock' ':(exclude,glob)**/pnpm-lock.yaml' ':(exclude,glob)**/package-lock.json' ':(exclude,glob)**/*.snap' ':(exclude,glob)**/bun.lock*')
REVS=(--exclude='refs/pull/*')
if [ -n "${UPSTREAM_GLOB:-}" ]; then REVS+=(--exclude="$UPSTREAM_GLOB" --all --not --glob="$UPSTREAM_GLOB"); else REVS+=(--all); fi
cd "$REPO"
git log "${REVS[@]}" --format=%H -i -E --grep="$STRONG" > "$OUT.msg_strong" || true
git log "${REVS[@]}" --format=%H -i -E --grep="$GENERIC" > "$OUT.msg_generic" || true
git log "${REVS[@]}" --format=%H --no-merges -i -E -G"$STRONG" -- . "${EXCL[@]}" > "$OUT.diff_strong" || true
git log "${REVS[@]}" --format=%H --no-merges -- ':(icase,glob)**/*darwin*' ':(icase,glob)**/*macos*' ':(icase,glob)**/*linux*' ':(glob)**/*.plist' ':(icase,glob)**/*launchd*' ':(icase,glob)**/*systemd*' ':(glob)**/*.service' ':(icase,glob)**/*entitlements*' ':(glob)**/*.desktop' ':(icase,glob)**/*apparmor*' ':(icase,glob)**/*notar*' ':(icase,glob)**/*codesign*' > "$OUT.path" || true
cat "$OUT.msg_strong" "$OUT.msg_generic" "$OUT.diff_strong" "$OUT.path" | sort -u > "$OUT.all"
total=$(git rev-list "${REVS[@]}" | wc -l | tr -d ' ')
echo "total_reachable=$total msg_strong=$(wc -l < "$OUT.msg_strong") msg_generic=$(wc -l < "$OUT.msg_generic") diff_strong=$(wc -l < "$OUT.diff_strong") path=$(wc -l < "$OUT.path") union=$(wc -l < "$OUT.all")"

