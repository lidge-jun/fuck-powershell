import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT, RUNTIME, MAC_CASE } from "./helpers.mjs";

const WIN = "---\nid: good-win\ntitle: Good Windows case\ncategory: aliases\nversions: \"both\"\nfailure: silent\ncontext: [agent]\nsource: first-party\nrepro: verified\nrefs:\n  - https://github.com/lidge-jun/fuck-powershell\n---\n\n# Good Windows case\n\n## Symptom\n\nx\n\n## Repro\n\nx\n\n## Cause\n\nx\n\n## Workaround\n\nx\n";
function caseText(id, category, front) {
  return "---\nid: " + id + "\ntitle: " + id + " title\ncategory: " + category + "\n" + front +
    "failure: silent\ncontext: [agent]\nsource: first-party\n" +
    (front.includes("repro:") ? "" : "repro: verified\n") +
    (front.includes("refs:") ? "" : "refs:\n  - https://github.com/goat-si/goat/pull/4135\n") +
    "---\n\n# " + id + " title\n\n## Symptom\n\nx\n\n## Repro\n\nx\n\n## Cause\n\nx\n\n## Workaround\n\nx\n";
}
function corpus(t, files) {
  const root = mkdtempSync(join(tmpdir(), "fp-schema-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(root, path, ".."), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  mkdirSync(join(root, "ontology", "concepts"), { recursive: true });
  return root;
}
// The OS folder a fixture belongs in, from its os line (absent = windows; several = cross-platform).
function osDirOf(front) {
  const os = (front.match(/^os: \[(.+)\]$/m)?.[1] ?? "windows").split(",").map(x => x.trim());
  return os.length > 1 ? "cross-platform" : os[0];
}
const run = (root, script) => spawnSync(RUNTIME, [join(ROOT, "scripts", script), root], { encoding: "utf8", windowsHide: true });
const MAC_OK = 'os: [macos]\napplies:\n  macos: ">=15"\nverified_on:\n  - "macos 26.1 arm64 · goat-si/goat#4135"\n';

test("lint accepts Windows-style and valid macOS cases", t => {
  const root = corpus(t, {
    "cases/windows/aliases/good-win.md": WIN,
    "cases/macos/permissions/good-mac.md": caseText("good-mac", "permissions", MAC_OK),
    "cases/macos/processes/fixture-macos-spawn.md": MAC_CASE,
  });
  const r = run(root, "lint-cases.mjs");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /3 cases OK/);
});

test("lint rejects each platform schema violation with its own diagnostic", t => {
  const bad = {
    "missing-verified": ['os: [macos]\n', /verified_on must cover macos/],
    "multi-missing-linux": ['os: [macos, linux]\nverified_on:\n  - "macos 26.1 · goat-si/goat#4135"\n', /verified_on must cover linux/],
    "entry-no-version": ['os: [macos]\nverified_on:\n  - "macos arm64 · first-party probe 2026-12-07"\n', /needs a macos version/],
    "macos-key-on-linux": ['os: [linux]\napplies:\n  macos: ">=15"\nverified_on:\n  - "linux ubuntu 24.04 · first-party probe 2026-12-07"\n', /applies\.macos needs macos in os/],
    "banana-range": ['os: [macos]\napplies:\n  macos: ">=banana"\nverified_on:\n  - "macos 26.1 · first-party probe 2026-12-07"\n', /bad range/],
    "versions-on-mac": ['os: [macos]\nversions: "both"\nverified_on:\n  - "macos 26.1 · first-party probe 2026-12-07"\n', /versions is the PowerShell axis/],
    "unknown-key": ['os: [macos]\napplies:\n  color: [red]\nverified_on:\n  - "macos 26.1 · first-party probe 2026-12-07"\n', /unknown applies key color/],
    "bad-os": ['os: [beos]\n', /bad os: beos/],
    "provenance-not-in-refs": ['os: [macos]\nverified_on:\n  - "macos 26.1 · goat-si/goat#9999"\n', /provenance goat-si\/goat#9999 is not in refs/],
    "bad-provenance": ['os: [macos]\nverified_on:\n  - "macos 26.1"\n', /needs a provenance after/],
    "not-observed-alone": ['os: [macos]\nverified_on:\n  - "macos not-observed · docs only"\n', /not-observed needs repro: historical/],
  };
  const files = { "cases/windows/aliases/good-win.md": WIN, "cases/macos/permissions/deep/too-deep.md": caseText("too-deep", "permissions", MAC_OK) };
  for (const [id, [front]] of Object.entries(bad)) files["cases/" + osDirOf(front) + "/permissions/" + id + ".md"] = caseText(id, "permissions", front);
  const r = run(corpus(t, files), "lint-cases.mjs");
  assert.equal(r.status, 1);
  for (const [id, [, diagnostic]] of Object.entries(bad)) {
    const lines = r.stderr.split(/\r?\n/).filter(l => l.includes(id + ".md:"));
    assert.ok(lines.some(l => diagnostic.test(l)), id + " -> " + lines.join(" | "));
  }
  assert.match(r.stderr, /too-deep\.md: case must live at cases\/<os>\/<category>\/<id>\.md/);
  assert.doesNotMatch(r.stderr, /good-win/);
});

test("historical not-observed side passes when another OS is observed", t => {
  const front = 'os: [macos, linux]\nverified_on:\n  - "macos 26.1 · goat-si/goat#4135"\n  - "linux not-observed · same mechanism, docs only"\n';
  const r = run(corpus(t, { "cases/cross-platform/services/both.md": caseText("both", "services", front) }), "lint-cases.mjs");
  assert.equal(r.status, 0, r.stderr);
});

test("V12 rejects a Case node with an unknown os", t => {
  const root = corpus(t, { "cases/windows/aliases/good-win.md": WIN });
  const graph = { nodes: [{ id: "case:good-win", type: "Case", label: "x", file: "cases/windows/aliases/good-win.md", failure: "silent", category: "aliases", os: ["beos"] }],
    edges: [{ from: "case:good-win", rel: "caused_by", to: "mechanism-x", src: "x" }, { from: "case:good-win", rel: "manifests_as", to: "error-x", src: "x" }] };
  graph.nodes.push({ id: "mechanism-x", type: "Mechanism", label: "m" }, { id: "error-x", type: "ErrorSignature", label: "e" });
  writeFileSync(join(root, "ontology", "graph.json"), JSON.stringify(graph));
  const r = run(root, "validate-graph.mjs");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /V12 bad os on case:good-win/);
  graph.nodes[0].os = ["windows"];
  writeFileSync(join(root, "ontology", "graph.json"), JSON.stringify(graph));
  assert.equal(run(root, "validate-graph.mjs").status, 0);
});

test("generators carry applicability and evidence, and leave Windows cases as they were", t => {
  const root = corpus(t, { "cases/windows/aliases/good-win.md": WIN, "cases/macos/permissions/good-mac.md": caseText("good-mac", "permissions", MAC_OK) });
  const skill = run(root, "build-skill.mjs");
  assert.equal(skill.status, 0, skill.stderr);
  const mac = readFileSync(join(root, "skills", "powershell-landmines", "references", "permissions.md"), "utf8");
  assert.match(mac, /^\n# good-mac title\n\nApplies: macos >=15\nSeen on: macos 26\.1 arm64 · goat-si\/goat#4135\n/);
  const win = readFileSync(join(root, "skills", "powershell-landmines", "references", "aliases.md"), "utf8");
  assert.equal(win, WIN.replace(/^---\n[\s\S]*?\n---\n/, ""));
  const sync = run(root, "sync-cases.mjs");
  assert.equal(sync.status, 0, sync.stderr);
  const page = readFileSync(join(root, "docs-site", "src", "content", "docs", "cases", "permissions", "good-mac.md"), "utf8");
  // The site renders case facts from one "fp" frontmatter object (JSON on one line).
  const fpOf = (text) => JSON.parse(text.match(/^fp: (.*)$/m)[1]);
  const macFp = fpOf(page);
  assert.deepEqual(macFp.os, ["macos"]);
  assert.equal(macFp.appliesSummary, "macos >=15");
  assert.deepEqual(macFp.verifiedOn, ["macos 26.1 arm64 · goat-si/goat#4135"]);
  assert.equal(macFp.versions, null);
  assert.equal(macFp.src, "cases/macos/permissions/good-mac.md");
  const winPage = readFileSync(join(root, "docs-site", "src", "content", "docs", "cases", "aliases", "good-win.md"), "utf8");
  const winFp = fpOf(winPage);
  assert.deepEqual(winFp.os, ["windows"]);
  assert.equal(winFp.versions, "both");
  assert.equal(winFp.appliesSummary, "");
  assert.deepEqual(winFp.verifiedOn, []);
});


test("evidence sentinel and component versions", t => {
  const ok = {
    "linux-systemd-version": 'os: [linux]\nverified_on:\n  - "linux systemd 255 · first-party probe 2026-12-07"\n',
    "mac-unrecorded": 'os: [macos]\nverified_on:\n  - "macos version-unrecorded · goat-si/goat#4135"\n',
    "linux-unrecorded-arch": 'os: [linux]\nverified_on:\n  - "linux version-unrecorded x64 · goat-si/goat#4135"\n',
  };
  const bad = {
    "linux-systemd-no-version": ['os: [linux]\nverified_on:\n  - "linux systemd · first-party probe 2026-12-07"\n', /needs a linux version/],
    "version-and-sentinel": ['os: [macos]\nverified_on:\n  - "macos 26.1 version-unrecorded · first-party probe 2026-12-07"\n', /version-unrecorded with a version/],
    "junk-fact": ['os: [linux]\nverified_on:\n  - "linux ubuntu 24.04 lidge · first-party probe 2026-12-07"\n', /unrecognized fact lidge/],
    "ambiguous-fact": ['os: [linux]\nverified_on:\n  - "linux 24.04 · first-party probe 2026-12-07"\n', /unrecognized fact 24\.04/],
  };
  const files = {};
  for (const [id, front] of Object.entries(ok)) files["cases/" + osDirOf(front) + "/services/" + id + ".md"] = caseText(id, "services", front);
  for (const [id, [front]] of Object.entries(bad)) files["cases/" + osDirOf(front) + "/services/" + id + ".md"] = caseText(id, "services", front);
  const r = run(corpus(t, files), "lint-cases.mjs");
  assert.equal(r.status, 1);
  for (const id of Object.keys(ok)) assert.doesNotMatch(r.stderr, new RegExp(id + "\\.md:"), r.stderr);
  for (const [id, [, diagnostic]] of Object.entries(bad)) {
    const lines = r.stderr.split(/\r?\n/).filter(l => l.includes(id + ".md:"));
    assert.ok(lines.some(l => diagnostic.test(l)), id + " -> " + lines.join(" | "));
  }
});


test("lint rejects a case whose OS folder does not match its os field", t => {
  const root = corpus(t, {
    "cases/macos/aliases/good-win.md": WIN,
    "cases/windows/permissions/good-mac.md": caseText("good-mac", "permissions", MAC_OK),
    "cases/linux/services/both.md": caseText("both", "services", 'os: [macos, linux]\nverified_on:\n  - "macos 26.1 · goat-si/goat#4135"\n  - "linux not-observed · docs only"\n'),
    "cases/plan9/aliases/elsewhere.md": WIN.replace(/good-win/g, "elsewhere"),
  });
  const r = run(root, "lint-cases.mjs");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /good-win\.md: OS folder 'macos' does not match os \[windows\] \(expected cases\/windows\/\)/);
  assert.match(r.stderr, /good-mac\.md: OS folder 'windows' does not match os \[macos\] \(expected cases\/macos\/\)/);
  assert.match(r.stderr, /both\.md: OS folder 'linux' does not match os \[macos, linux\] \(expected cases\/cross-platform\/\)/);
  assert.match(r.stderr, /elsewhere\.md: OS folder 'plan9' does not match os \[windows\]/);
});

test("a verified Windows case may carry a documented, not-observed macOS or Linux side", t => {
  const front = 'os: [windows, linux]\nversions: "both"\nverified_on:\n  - "linux not-observed · documented in the Node path docs"\n';
  const root = corpus(t, { "cases/cross-platform/services/winlinux.md": caseText("winlinux", "services", front) });
  const r = run(root, "lint-cases.mjs");
  assert.equal(r.status, 0, r.stderr);
  const historical = corpus(t, { "cases/cross-platform/services/winlinux.md": caseText("winlinux", "services", front + "repro: historical\n").replace("repro: historical\nrepro: verified\n", "repro: historical\n") });
  assert.equal(run(historical, "lint-cases.mjs").status, 0);
});

test("lint places iOS and Android cases in their own folders and accepts Android vendor docs", t => {
  const IOS_OK = 'os: [ios]\napplies:\n  ios: ">=17"\n  env: [physical]\nverified_on:\n  - "ios 17 physical · goat-si/goat#4135"\n';
  const ANDROID_DOC = 'os: [android]\nverified_on:\n  - "android not-observed · documented in the adb guide"\nrepro: historical\nrefs:\n  - https://developer.android.com/tools/adb\n';
  const third = (text) => text.replace("source: first-party", "source: third-party");
  const ok = corpus(t, {
    "cases/ios/versions/good-ios.md": caseText("good-ios", "versions", IOS_OK),
    "cases/android/ci-agents/good-android.md": third(caseText("good-android", "ci-agents", ANDROID_DOC)),
    "cases/android/ci-agents/aosp-android.md": third(caseText("aosp-android", "ci-agents", ANDROID_DOC.replace("https://developer.android.com/tools/adb", "https://android.googlesource.com/platform/system/core/+/android-cts-7.0_r18/adb/commandline.cpp"))),
  });
  const r = run(ok, "lint-cases.mjs");
  assert.equal(r.status, 0, r.stderr);
  const bad = corpus(t, {
    "cases/macos/versions/misplaced-ios.md": caseText("misplaced-ios", "versions", IOS_OK),
    "cases/android/ci-agents/blog-only.md": third(caseText("blog-only", "ci-agents", ANDROID_DOC.replace("https://developer.android.com/tools/adb", "https://example.com/adb-tips"))),
  });
  const b = run(bad, "lint-cases.mjs");
  assert.equal(b.status, 1);
  assert.match(b.stderr, /misplaced-ios\.md: OS folder 'macos' does not match os \[ios\] \(expected cases\/ios\/\)/);
  assert.match(b.stderr, /blog-only\.md: third-party case requires/);
});
