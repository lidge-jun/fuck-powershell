import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, appendFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildGraph, createIndex, search, preflight, errors, getCase, parseCaseMarkdown, corpusSignature, loadSnapshot, resolveRoot } from "../scripts/lib/fp-core.mjs";
import { symlinkSync } from "node:fs";

function git(root, ...args) {
  const r = spawnSync("git", ["-C", root, "-c", "user.name=t", "-c", "user.email=t@t", ...args], { encoding: "utf8", windowsHide: true });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout.trim();
}
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "fp-core-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "cases", "windows", "sample"), { recursive: true });
  mkdirSync(join(root, "ontology", "concepts"), { recursive: true });
  writeFileSync(join(root, "ontology", "concepts", "runtime.md"), "---\nid: runtime-node\ntype: Runtime\nlabel: Node\n---\n");
  writeFileSync(join(root, "cases", "windows", "sample", "first.md"), "---\nid: first\ntitle: First Case\ncategory: sample\nversions: \"both\"\nfailure: enoent\nrefs:\n  - https://example.com/a\n  - https://example.com/b\nontology:\n  affects: [runtime-node]\n  manifests_as: [error-enoent]\n---\n\n# First Case\n\n## Symptom\n\nFailure.\n\n## Repro\n\nRun it.\n\n## Cause\n\nCause.\n\n## Workaround\n\nFix.\n");
  git(root, "init", "-q"); git(root, "add", "."); git(root, "commit", "-qm", "initial");
  return root;
}

test("graph and lookup preserve public shapes", t => {
  const root = fixture(t), ix = createIndex(buildGraph(root));
  assert.equal(search(ix, "first")[0].id, "first");
  assert.deepEqual(preflight(ix, { runtime: "node" }), {
    risk: "medium", cases: [{ id: "first", title: "First Case", file: "cases/windows/sample/first.md", category: "sample", failure: "enoent", os: ["windows"], score: 1, reason: ["affects:runtime-node"] }], constraints: []
  });
  assert.equal(errors(ix, "enoent").cases[0].id, "first");
  assert.equal(errors(ix, "error-enoent").signature, "error-enoent");
  assert.equal(getCase(ix, root, "missing"), null);
  assert.match(getCase(ix, root, "first").markdown, /## Workaround/);
});

test("case markdown parses CRLF, refs and sections", t => {
  const root = fixture(t);
  const markdown = readFileSync(join(root, "cases", "windows", "sample", "first.md"), "utf8").replace(/\n/g, "\r\n");
  const parsed = parseCaseMarkdown(markdown);
  assert.equal(parsed.title, "First Case");
  assert.equal(parsed.versions, "both");
  assert.deepEqual(parsed.refs, ["https://example.com/a", "https://example.com/b"]);
  assert.equal(parsed.sections.Workaround, "Fix.");
  assert.equal(parsed.sections.Symptom, "Failure.");
  assert.equal(parseCaseMarkdown("---\ntitle: Fallback\n---\n").title, "Fallback");
  assert.deepEqual(parseCaseMarkdown("# Plain").refs, []);
  assert.equal(resolveRoot(import.meta.url, { FP_HOME: root }), root);
});

test("snapshot keeps corpus head distinct from checkout head", t => {
  const root = fixture(t);
  const initial = loadSnapshot(root, null), firstHead = initial.head;
  assert.equal(initial.caseCount, 1);
  writeFileSync(join(root, "README.md"), "new"); git(root, "add", "."); git(root, "commit", "-qm", "readme");
  const busy = loadSnapshot(root, initial, { isBusy: () => true });
  assert.equal(busy.head, firstHead);
  assert.notEqual(busy.checkoutHead, firstHead);
  const same = loadSnapshot(root, initial);
  assert.equal(same.ix, initial.ix);
  assert.equal(same.head, same.checkoutHead);
  assert.notEqual(same.head, firstHead);
  writeFileSync(join(root, "cases", "windows", "sample", "second.md"), "---\nid: second\ntitle: Second\ncategory: sample\n---\n# Second\n");
  const rebuilt = loadSnapshot(root, same);
  assert.equal(rebuilt.caseCount, 2);
  assert.notEqual(rebuilt.sig, same.sig);
  assert.equal(rebuilt.head, rebuilt.checkoutHead);
});

test("rebuild failure serves old index and recovers", t => {
  const root = fixture(t), initial = loadSnapshot(root, null);
  const concept = join(root, "ontology", "concepts", "runtime.md");
  writeFileSync(concept, "---\nid: runtime-node\n---\n");
  const failed = loadSnapshot(root, initial);
  assert.equal(failed.ix, initial.ix);
  assert.equal(failed.head, initial.head);
  assert.equal(failed.sig, null);
  assert.match(failed.warning, /^corpus rebuild failed: concept missing id\/type/);
  assert.throws(() => loadSnapshot(root, null), /concept missing id\/type/);
  writeFileSync(concept, "---\nid: runtime-node\ntype: Runtime\n---\n");
  const recovered = loadSnapshot(root, failed);
  assert.equal(recovered.caseCount, 1);
  assert.equal(recovered.warning, undefined);
});

test("unstable reads retry once, then fall back or throw", t => {
  const root = fixture(t), initial = loadSnapshot(root, null);
  const file = join(root, "cases", "windows", "sample", "first.md");
  let builds = 0;
  const retry = loadSnapshot(root, initial, { onBuilt: () => { if (++builds === 1) appendFileSync(file, "changed\n"); } });
  assert.equal(builds, 0, "unchanged signature reuses cache");
  appendFileSync(file, "start\n");
  builds = 0;
  const stable = loadSnapshot(root, initial, { onBuilt: () => { if (++builds === 1) appendFileSync(file, "changed\n"); } });
  assert.equal(builds, 2);
  assert.equal(stable.caseCount, 1);
  assert.equal(stable.sig, corpusSignature(root));
  appendFileSync(file, "again\n");
  const fallback = loadSnapshot(root, stable, { onBuilt: () => appendFileSync(file, "move\n") });
  assert.equal(fallback.ix, stable.ix);
  assert.equal(fallback.sig, null);
  assert.match(fallback.warning, /corpus is changing/);
  assert.throws(() => loadSnapshot(root, null, { onBuilt: () => appendFileSync(file, "move\n") }), /corpus is changing; retry/);
});

test("uncommitted corpus files mark the snapshot dirty", t => {
  const root = fixture(t);
  const clean = loadSnapshot(root, null);
  assert.equal(clean.dirty, false);
  writeFileSync(join(root, "cases", "windows", "sample", "second.md"), readFileSync(join(root, "cases", "windows", "sample", "first.md"), "utf8").replace(/first/g, "second"));
  const dirty = loadSnapshot(root, clean);
  assert.equal(dirty.dirty, true);
  assert.equal(dirty.caseCount, 2);
  git(root, "add", "."); git(root, "commit", "-qm", "second");
  const committed = loadSnapshot(root, dirty);
  assert.equal(committed.dirty, false);
  assert.equal(committed.ix, dirty.ix);
});

test("an unreadable corpus file falls back to the previous index", { skip: process.platform === "win32" && "symlinks need privilege on Windows" }, t => {
  const root = fixture(t);
  const prev = loadSnapshot(root, null);
  symlinkSync("missing-target.md", join(root, "cases", "windows", "sample", "ghost.md"));
  const snap = loadSnapshot(root, prev);
  assert.equal(snap.ix, prev.ix);
  assert.equal(snap.sig, null);
  assert.match(snap.warning, /^corpus unreadable: .*serving previous index$/);
  assert.throws(() => loadSnapshot(root, null), /corpus unreadable/);
});

import { parseFrontmatter } from "../scripts/lib/frontmatter.mjs";
import { createScope } from "../scripts/lib/platform.mjs";

test("frontmatter keeps top-level dash lists and leaves other shapes alone", () => {
  const text = "---\r\nid: x # trailing comment\r\nrefs:\r\n  - \"https://example.com/a#frag\"\r\n  - https://example.com/b\r\nverified_on:\r\n- \"macos 26.1 · first-party probe 2026-12-07\"\r\nos: [macos, linux]\r\nontology:\r\n  affects: [runtime-node, env-windows]\r\n  caused_by:\r\n    - mechanism-x\r\napplies:\r\n  macos: \">=15 <26\"\r\n  distro: [ubuntu >=22.04, debian]\r\nafter: value\r\n---\r\n";
  const fm = parseFrontmatter(text);
  assert.equal(fm.id, "x");
  assert.deepEqual(fm.refs, ["https://example.com/a#frag", "https://example.com/b"]);
  assert.deepEqual(fm.verified_on, ["macos 26.1 · first-party probe 2026-12-07"]);
  assert.deepEqual(fm.os, ["macos", "linux"]);
  assert.deepEqual(fm.ontology, { affects: ["runtime-node", "env-windows"], caused_by: ["mechanism-x"] });
  assert.deepEqual(fm.applies, { macos: ">=15 <26", distro: ["ubuntu >=22.04", "debian"] });
  assert.equal(fm.after, "value");
});

function scopedFixture(t, extra = {}) {
  const root = mkdtempSync(join(tmpdir(), "fp-scope-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "cases", "windows", "sample"), { recursive: true });
  mkdirSync(join(root, "ontology", "concepts"), { recursive: true });
  writeFileSync(join(root, "ontology", "concepts", "runtime.md"), "---\nid: runtime-node\ntype: Runtime\nlabel: Node\n---\n");
  const cases = {
    "win": "versions: \"both\"\n",
    "mac-bounded": "os: [macos]\napplies:\n  macos: \">=15 <26\"\n",
    "linux-musl": "os: [linux]\napplies:\n  libc: [musl]\n  arch: [x64]\n",
    "linux-ubuntu": "os: [linux]\napplies:\n  distro: [ubuntu >=22.04]\n",
    "multi": "os: [macos, linux]\napplies:\n  macos: \">=14\"\n",
    "linux-selinux": "os: [linux]\napplies:\n  lsm: [selinux]\n",
    ...extra,
  };
  for (const [id, front] of Object.entries(cases)) {
    const os = (front.match(/^os: \[(.+)\]$/m)?.[1] ?? "windows").split(",").map(s => s.trim());
    const dir = join(root, "cases", os.length > 1 ? "cross-platform" : os[0], "sample");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, id + ".md"), "---\nid: " + id + "\ntitle: spawn " + id + "\ncategory: sample\n" + front +
      "failure: hard-error\nontology:\n  affects: [runtime-node]\n  manifests_as: [error-enoent]\n---\n\n# spawn " + id + "\n");
  }
  const ix = createIndex(buildGraph(root));
  ix.root = root;
  return ix;
}
const ids = list => list.map(c => c.id).sort();

test("unscoped lookups return every case with its os", t => {
  const ix = scopedFixture(t);
  const hits = search(ix, "spawn");
  assert.equal(hits.length, 6);
  assert.deepEqual(hits.find(c => c.id === "win").os, ["windows"]);
  assert.deepEqual(hits.find(c => c.id === "multi").os, ["macos", "linux"]);
  assert.equal(hits[0].applies, undefined);
  assert.equal(preflight(ix, { runtime: "node" }).filter, undefined);
});

test("scoped search, preflight and errors exclude contradictions and count them", t => {
  const ix = scopedFixture(t);
  const mac = createScope({ os: "macos" });
  const hits = search(ix, "spawn", mac);
  assert.deepEqual(ids(hits), ["mac-bounded", "multi"]);
  assert.deepEqual(hits.find(c => c.id === "mac-bounded").applies, { verdict: "unknown", unknown: ["macos"] });
  assert.deepEqual(mac.summary().excluded, { total: 4, byFacet: { os: 4 } });

  const mac26 = createScope({ platform: "macos 26.1" });
  assert.deepEqual(ids(preflight(ix, { runtime: "node" }, mac26).cases), ["multi"]);
  assert.deepEqual(mac26.summary().excluded, { total: 5, byFacet: { os: 4, macos: 1 } });
  assert.equal(preflight(ix, { runtime: "node" }, createScope({ os: "macos" })).filter.os, "macos");

  const linux = createScope({ os: "linux", platform: "alpine 3.20 glibc arm64" });
  const errs = errors(ix, "enoent", linux);
  assert.deepEqual(ids(errs.cases), ["linux-selinux", "multi"]);
  assert.deepEqual(errs.filter.excluded, { total: 4, byFacet: { os: 2, libc: 1, arch: 1, distro: 1 } });
  assert.deepEqual(errs.cases.find(c => c.id === "linux-selinux").applies, { verdict: "unknown", unknown: ["lsm"] });
  assert.deepEqual(errs.filter.platform, "alpine 3.20 glibc arm64");
});

test("scope filters before truncation", t => {
  const extra = {};
  // Nine Windows cases outscore the macOS one (two query words against one), so unscoped
  // truncation to eight drops it whatever the folder order; the scope must filter first.
  for (let i = 0; i < 9; i++) extra["watch-win-" + i] = "versions: \"both\"\n";
  const ix = scopedFixture(t, extra);
  assert.ok(!search(ix, "spawn watch").some(c => c.id === "mac-bounded"));
  assert.ok(search(ix, "spawn watch", createScope({ os: "macos" })).some(c => c.id === "mac-bounded"));
});

test("getCase reports applicability when scoped", t => {
  const ix = scopedFixture(t);
  const fileRoot = ix.root;
  assert.equal(getCase(ix, fileRoot, "mac-bounded").applicability, undefined);
  assert.deepEqual(getCase(ix, fileRoot, "mac-bounded", createScope({ platform: "macos 26.1" })).applicability,
    { verdict: "mismatch", unknown: [], mismatch: ["macos"] });
  assert.deepEqual(getCase(ix, fileRoot, "mac-bounded").os, ["macos"]);
});

