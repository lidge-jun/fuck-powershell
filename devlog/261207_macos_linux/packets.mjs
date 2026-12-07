#!/usr/bin/env node
// Evidence packets for the 261207 macOS/Linux mining round (copied from the Windows round, tokens changed).
//   node packets.mjs <mirror.git> <candidates.txt> <out-prefix>
// For every candidate SHA: patch-id (to collapse rebased/cherry-picked copies onto
// the oldest commit), merge flag, changed files, a docs-only flag (every changed path
// is markdown/text/image/lockfile) and up to 12 diff lines that match the Windows
// token set. Writes <out>.tsv (one row per candidate) and <out>.packets.txt.
import { spawnSync, spawn } from "node:child_process";
import { readFileSync, writeFileSync, createWriteStream } from "node:fs";
import { createInterface } from "node:readline";

const [repo, candFile, out] = process.argv.slice(2);
const cands = readFileSync(candFile, "utf8").split("\n").filter(s => /^[0-9a-f]{40}$/.test(s));
const TOKENS = /darwin|macos|mac ?os|launchd|launchctl|launch(agent|daemon)|\.plist|tcc|codesign|notari|stapler|gatekeeper|quarantine|com\.apple\.|xattr|spctl|syspolicyd|keychain|sandbox-exec|seatbelt|apfs|\/private\/(var|tmp)|\/var\/folders|rosetta|homebrew|\/opt\/homebrew|dyld|dylib|fsevents|kqueue|spotlight|translocat|nsworkspace|cgevent|axisprocesstrusted|screencapture|lsuielement|entitlement|hdiutil|\.dmg|open -[na]\b|sw_vers|osascript|smappservice|systemd|systemctl|journalctl|loginctl|linger|xdg_|xdg-open|dbus|wayland|\bx11\b|xvfb|xdotool|inotify|max_user_watches|cgroup|\boom\b|glibc|musl|alpine|apparmor|selinux|snapd|flatpak|appimage|fuse|\/proc\/|setsid|prctl|pdeathsig|sigchld|sigterm|sigkill|sighup|zombie|os-release|libsecret|gnome-keyring|pidfd|seccomp|bwrap|unshare|\/run\/user|target_os = "(macos|linux)"|platform === .(darwin|linux)|"darwin"|"linux"|arm64|aarch64|ulimit|emfile|umask|eacces|setuid|killpg|process group|\/bin\/sh|login shell/i;
const DOC = /(\.(md|mdx|txt|png|jpe?g|gif|svg|webp|lock|snap)$)|(^|\/)(pnpm-lock\.yaml|package-lock\.json|bun\.lockb?|Cargo\.lock|CHANGELOG[^/]*)$/i;
const git = (args, input) => spawnSync("git", ["-C", repo, ...args], { input, maxBuffer: 1 << 30, encoding: "utf8" });

const meta = new Map();
const m = git(["log", "--no-walk=unsorted", "--stdin", "--format=@@%H%x09%P%x09%ad%x09%s", "--date=short", "--name-only"], cands.join("\n"));
let cur = null;
for (const line of m.stdout.split("\n")) {
  if (line.startsWith("@@")) {
    const [sha, parents, date, ...subj] = line.slice(2).split("\t");
    cur = { sha, merge: parents.split(" ").length > 1, date, subject: subj.join("\t"), files: [], hits: [], pid: "" };
    meta.set(sha, cur);
  } else if (line.trim() && cur) cur.files.push(line.trim());
}
// patch-ids and matching diff lines, in batches of 50 commits (a single -p over thousands of
// commits overflows a JS string). A batch whose diff is still too large falls back to one commit
// at a time, and a single oversized commit is reduced in the shell (patch-id + token grep).
const scan = (text) => {
  const pid = spawnSync("git", ["patch-id", "--stable"], { input: text, maxBuffer: 1 << 30, encoding: "utf8" });
  for (const line of pid.stdout.split("\n")) { const [id, sha] = line.split(" "); if (meta.has(sha)) meta.get(sha).pid = id; }
  let c = null;
  for (const line of text.toString("utf8").split("\n")) {
    if (line.startsWith("commit ")) { c = meta.get(line.slice(7).trim()); continue; }
    if (!c || c.hits.length >= 12) continue;
    if ((line[0] === "+" || line[0] === "-") && !line.startsWith("+++") && !line.startsWith("---") && TOKENS.test(line))
      c.hits.push(line.slice(0, 220));
  }
};
const LIMIT = 300 * 1024 * 1024;
const big = [];
for (let i = 0; i < cands.length; i += 50) {
  const batch = cands.slice(i, i + 50);
  const r = spawnSync("git", ["-C", repo, "log", "--no-walk=unsorted", "--stdin", "-p", "--format=commit %H"], { input: batch.join("\n"), maxBuffer: 2 ** 31 - 1 });
  if (!r.error && r.stdout.length < LIMIT) { scan(r.stdout); continue; }
  for (const sha of batch) {
    const one = spawnSync("git", ["-C", repo, "show", "-p", "--format=commit %H", sha], { maxBuffer: 2 ** 31 - 1 });
    if (!one.error && one.stdout.length < LIMIT) scan(one.stdout); else big.push(sha);
  }
}
const GREP = "darwin|macos|launchd|launchctl|plist|tcc|codesign|notari|quarantine|xattr|keychain|dyld|fsevents|systemd|systemctl|journalctl|linger|xdg_|dbus|wayland|x11|inotify|cgroup|glibc|musl|apparmor|selinux|flatpak|/proc/|setsid|prctl|pdeathsig|sigchld|zombie|target_os";
for (const sha of big) {
  const c = meta.get(sha); if (!c) continue;
  const id = spawnSync("sh", ["-c", 'git -C "$0" show "$1" | git patch-id --stable', repo, sha], { encoding: "utf8" });
  c.pid = (id.stdout.split(" ")[0] || "").trim();
  const h = spawnSync("sh", ["-c", 'git -C "$0" show -U0 --format= "$1" | grep -E "^[-+]" | grep -v -E "^([+]{3}|-{3})" | grep -iE "$2" | head -12 | cut -c1-220', repo, sha, GREP], { encoding: "utf8" });
  c.hits = h.stdout.split("\n").filter(Boolean);
  c.oversized = true;
}
// dedupe by patch-id onto the oldest
const byPid = new Map();
for (const c of [...meta.values()].sort((a, b) => a.date.localeCompare(b.date))) {
  if (!c.pid || c.merge) continue;
  if (byPid.has(c.pid)) c.dupOf = byPid.get(c.pid); else byPid.set(c.pid, c.sha);
}
const rows = [], pk = [];
for (const sha of cands) {
  const c = meta.get(sha); if (!c) continue;
  c.docOnly = c.files.length > 0 && c.files.every(f => DOC.test(f));
  const cls = c.dupOf ? "DUP" : c.merge ? "MERGE" : c.files.length === 0 ? "EMPTY" : c.docOnly ? "DOCS" : "CODE";
  rows.push([sha, c.date, cls, c.dupOf ?? "", c.files.length, c.subject].join("\t"));
  if (cls !== "DUP" && cls !== "EMPTY") pk.push("### " + sha.slice(0, 10) + " [" + cls + "] " + c.date + " " + c.subject + "\nfiles(" + c.files.length + "): " + c.files.slice(0, 8).join(" ") + (c.files.length > 8 ? " ..." : "") + "\n" + c.hits.join("\n") + "\n");
}
writeFileSync(out + ".tsv", rows.join("\n") + "\n");
writeFileSync(out + ".packets.txt", pk.join("\n"));
const count = k => rows.filter(r => r.split("\t")[2] === k).length;
console.log(out, "candidates=" + rows.length, "CODE=" + count("CODE"), "DOCS=" + count("DOCS"), "MERGE=" + count("MERGE"), "DUP=" + count("DUP"), "EMPTY=" + count("EMPTY"));

