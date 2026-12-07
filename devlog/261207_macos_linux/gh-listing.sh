#!/usr/bin/env bash
# PR and issue listing for the 261207 macOS/Linux round (copied from the Windows round, title set changed). Pages through EVERY PR and issue with
# gh pr list / gh issue list (GraphQL, no search-API rate limit) and keeps the ones
# whose title matches TITLE_RE or that carry a label containing macos, darwin or linux.
# Output: kind<TAB>number<TAB>state<TAB>title<TAB>url.
#   gh-listing.sh <owner/repo> <out.tsv>
set -euo pipefail
R="$1"; OUT="$2"
TITLE_RE='darwin|macos|mac os|osx|launchd|launchctl|plist|tcc|codesign|notari|gatekeeper|quarantine|xattr|keychain|apfs|rosetta|homebrew|dyld|fsevents|spotlight|translocat|dmg|login item|systemd|systemctl|journal|linger|xdg|dbus|wayland|x11|xvfb|inotify|cgroup|oom|glibc|musl|alpine|apparmor|selinux|snap|flatpak|appimage|fuse|/proc|setsid|prctl|pdeathsig|sigchld|zombie|linux|ubuntu|debian|fedora|arm64|aarch64|ulimit|emfile|locale|sigterm|sigkill|focus|notification|permission prompt|input monitoring|accessibility'
JQ='.[] | select((.title|test($re;"i")) or ([.labels[].name|test("macos|darwin|linux|mac";"i")]|any)) | [$kind, .number, .state, .title, .url] | @tsv'
{
  gh pr list --repo "$R" --state all --limit 20000 --json number,title,state,url,labels | jq -r --arg re "$TITLE_RE" --arg kind pr "$JQ"
  # forks with issues disabled: gh exits non-zero; record that as zero issues
  { gh issue list --repo "$R" --state all --limit 20000 --json number,title,state,url,labels 2>/dev/null || echo '[]'; } | jq -r --arg re "$TITLE_RE" --arg kind issue "$JQ"
} > "$OUT"
echo "$R prs=$(gh pr list --repo "$R" --state all --limit 20000 --json number | jq length) issues=$({ gh issue list --repo "$R" --state all --limit 20000 --json number 2>/dev/null || echo '[]'; } | jq length) matched=$(wc -l < "$OUT" | tr -d ' ')"
