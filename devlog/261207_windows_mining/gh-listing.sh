#!/usr/bin/env bash
# PR and issue listing for the 261207 round. Pages through EVERY PR and issue with
# gh pr list / gh issue list (GraphQL, no search-API rate limit) and keeps the ones
# whose title matches TITLE_RE or that carry a label containing "windows".
# Output: kind<TAB>number<TAB>state<TAB>title<TAB>url.
#   gh-listing.sh <owner/repo> <out.tsv>
set -euo pipefail
R="$1"; OUT="$2"
TITLE_RE='win32|windows|powershell|pwsh|cmd\.exe|comspec|pathext|crlf|utf-16|codepage|chcp|max_path|long path|taskkill|job object|conpty|conhost|wsl|msys|mingw|git bash|git-bash|icacls|userprofile|appdata|defender|smartscreen|schtasks|task scheduler|winsw|\.ps1|\.cmd|\.bat|npm\.cmd|cross-spawn|node-pty|einval|ebusy|eperm|sharing violation|junction|verbatim|backslash|drive letter'
JQ='.[] | select((.title|test($re;"i")) or ([.labels[].name|test("windows";"i")]|any)) | [$kind, .number, .state, .title, .url] | @tsv'
{
  gh pr list --repo "$R" --state all --limit 20000 --json number,title,state,url,labels | jq -r --arg re "$TITLE_RE" --arg kind pr "$JQ"
  # forks with issues disabled: gh exits non-zero; record that as zero issues
  { gh issue list --repo "$R" --state all --limit 20000 --json number,title,state,url,labels 2>/dev/null || echo '[]'; } | jq -r --arg re "$TITLE_RE" --arg kind issue "$JQ"
} > "$OUT"
echo "$R prs=$(gh pr list --repo "$R" --state all --limit 20000 --json number | jq length) issues=$({ gh issue list --repo "$R" --state all --limit 20000 --json number 2>/dev/null || echo '[]'; } | jq length) matched=$(wc -l < "$OUT" | tr -d ' ')"
