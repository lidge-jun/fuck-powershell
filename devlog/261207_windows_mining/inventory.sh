#!/usr/bin/env bash
# Candidate inventory for the 261207 Windows mining round.
#   inventory.sh <mirror.git> <out-prefix>
# UPSTREAM_GLOB=refs/upstream/* (fork mode): upstream refs fetched into the fork are
# excluded, so only commits unreachable from upstream are listed. Fork-only.sh then
# drops the ones whose patch-id matches an upstream commit (rebases, cherry-picks).
# Scope: every ref except refs/pull/* (branches, tags, rescue refs). refs/pull/* is covered
# through the GitHub PR/issue title listing (pr_*.tsv) instead, because PR heads
# duplicate the squash commits that landed.
# STRONG tokens are Windows-only and are matched in subject, body AND diff
# content (-G). GENERIC tokens (HOME, symlink, BOM, shim, registry...) are matched
# in subject and body only: in diff content they match nearly every commit.
set -euo pipefail
REPO="$1"; OUT="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; shift 2
STRONG='win32|windows|powershell|pwsh|cmd\.exe|comspec|pathext|crlf|utf-16|utf16|chcp|codepage|code page|max_path|longpath|long path|taskkill|job object|jobobject|assignprocesstojobobject|create_no_window|detached_process|windowshide|verbatim|schtasks|task scheduler|winsw|conpty|conhost|wslpath|wsl\.exe|wsl2|msys|mingw|git-bash|git bash|icacls|userprofile|localappdata|appdata|defender|smartscreen|zone\.identifier|hkcu|hkey_|where\.exe|npm\.cmd|npx\.cmd|cross-spawn|node-pty|einval|cve-2024-27980|cve-2024-24576|ebusy|eperm|error_access_denied|sharing violation|os error 32|junction|\.ps1|\.bat["\x27 ]|\.cmd["\x27 ]|cfg\(windows\)|target_os = "windows"|platform === .win32'
GENERIC='symlink|eacces|uac|elevat|registry|byte order mark|bom|shim|homedir|[$]home|home env|path env|execa|enoent|line ending|backslash|drive letter|case-insensitive|security identifier|mark of the web|motw|antivirus|wsl|acl'
REVS=(--exclude='refs/pull/*')
if [ -n "${UPSTREAM_GLOB:-}" ]; then REVS+=(--exclude="$UPSTREAM_GLOB" --all --not --glob="$UPSTREAM_GLOB"); else REVS+=(--all); fi
cd "$REPO"
git log "${REVS[@]}" --format=%H -i -E --grep="$STRONG" > "$OUT.msg_strong" || true
git log "${REVS[@]}" --format=%H -i -E --grep="$GENERIC" > "$OUT.msg_generic" || true
git log "${REVS[@]}" --format=%H --no-merges -i -E -G"$STRONG" > "$OUT.diff_strong" || true
git log "${REVS[@]}" --format=%H --no-merges -- ':(icase,glob)**/*windows*' ':(icase,glob)**/*win32*' ':(glob)**/*.ps1' ':(glob)**/*.cmd' ':(glob)**/*.bat' ':(icase,glob)**/*powershell*' ':(icase,glob)**/*wsl*' > "$OUT.path" || true
cat "$OUT.msg_strong" "$OUT.msg_generic" "$OUT.diff_strong" "$OUT.path" | sort -u > "$OUT.all"
total=$(git rev-list "${REVS[@]}" | wc -l | tr -d ' ')
echo "total_reachable=$total msg_strong=$(wc -l < "$OUT.msg_strong") msg_generic=$(wc -l < "$OUT.msg_generic") diff_strong=$(wc -l < "$OUT.diff_strong") path=$(wc -l < "$OUT.path") union=$(wc -l < "$OUT.all")"
