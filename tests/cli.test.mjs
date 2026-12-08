import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, cpSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "..");
const RUNTIME = process.env.FP_MCP_RUNTIME || process.execPath;
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "fp-cli-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "ontology"));
  cpSync(join(SOURCE, "scripts"), join(root, "scripts"), { recursive: true });
  cpSync(join(SOURCE, "cases"), join(root, "cases"), { recursive: true });
  cpSync(join(SOURCE, "ontology", "concepts"), join(root, "ontology", "concepts"), { recursive: true });
  return root;
}
function run(root, ...args) {
  return spawnSync(RUNTIME, [join(root, "scripts", "fp.mjs"), ...args], { encoding: "utf8", cwd: root, windowsHide: true });
}
test("preflight JSON has the documented high risk", t => {
  const root = fixture(t);
  const r = run(root, "preflight", "--runtime", "node", "--operation", "spawn", "--target", "npm", "--json");
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.risk, "high");
  assert.ok(out.cases.some(c => c.id === "spawn-npm-enoent-einval"));
});
test("preflight for a Rust host spawning npm reaches the Rust shim cases", t => {
  const root = fixture(t);
  const r = run(root, "preflight", "--runtime", "rust", "--operation", "spawn", "--target", "npm", "--json");
  assert.equal(r.status, 0, r.stderr);
  const byId = new Map(JSON.parse(r.stdout).cases.map(c => [c.id, c]));
  for (const id of ["npm-global-install-is-only-shims", "spawn-npm-enoent-einval"]) {
    assert.ok(byId.has(id), [...byId.keys()].join(", "));
    assert.ok(byId.get(id).reason.includes("affects:runtime-rust"), byId.get(id).reason.join(", "));
  }
});
test("unknown case, usage and unknown command preserve exit behavior", t => {
  const root = fixture(t);
  const unknown = run(root, "case", "not-a-case");
  assert.equal(unknown.status, 1);
  assert.equal(unknown.stderr, "unknown case not-a-case\n");
  const usage = run(root);
  assert.equal(usage.status, 0);
  assert.equal(usage.stdout, "usage: fp <search|preflight|case|errors> ...\n");
  const bogus = run(root, "bogus");
  assert.equal(bogus.status, 1);
  assert.equal(bogus.stdout, usage.stdout);
});

import { writeFileSync } from "node:fs";
import { MAC_CASE } from "./helpers.mjs";
function macFixture(t) {
  const root = fixture(t);
  mkdirSync(join(root, "cases", "macos", "processes"), { recursive: true });
  writeFileSync(join(root, "cases", "macos", "processes", "fixture-macos-spawn.md"), MAC_CASE);
  return root;
}
test("search, errors, preflight and case honor --os and --platform", t => {
  const root = macFixture(t);
  const plain = run(root, "search", "spawn");
  assert.equal(plain.status, 0, plain.stderr);
  assert.doesNotMatch(plain.stdout, /filtered:/);
  const mac = run(root, "search", "spawn", "--os", "macos");
  assert.equal(mac.status, 0, mac.stderr);
  assert.match(mac.stdout, /fixture-macos-spawn .*\[unknown: macos, arch\]/);
  assert.doesNotMatch(mac.stdout, /spawn-npm-enoent-einval/);
  assert.match(mac.stdout, /^filtered: \d+ outside scope \(os \d+\)$/m);
  const pf = run(root, "preflight", "--runtime", "node", "--operation", "spawn", "--os", "macos", "--platform", "15.4 arm64", "--json");
  assert.equal(pf.status, 0, pf.stderr);
  const out = JSON.parse(pf.stdout);
  const fixtureHit = out.cases.find(c => c.id === "fixture-macos-spawn");
  assert.deepEqual(fixtureHit.applies, { verdict: "match", unknown: [] });
  assert.ok(out.cases.every(c => c.os.includes("macos")));
  assert.ok(out.filter.excluded.total > 0);
  const errs = run(root, "errors", "enoent", "--platform", "macos 26.1");
  assert.equal(errs.status, 0, errs.stderr);
  assert.doesNotMatch(errs.stdout, /fixture-macos-spawn/);
  assert.match(errs.stdout, /macos 1/);
  const kase = run(root, "case", "fixture-macos-spawn", "--platform", "macos 26.1");
  assert.equal(kase.status, 0, kase.stderr);
  assert.match(kase.stdout.split("\n")[0], /^applies: mismatch \(macos\)$/);
  assert.equal(run(root, "case", "fixture-macos-spawn").stdout.startsWith("---"), true);
  const conflict = run(root, "search", "spawn", "--os", "linux", "--platform", "macos");
  assert.equal(conflict.status, 2);
  assert.match(conflict.stderr, /conflict/);
});


test("permission, service and process operations reach the macOS and Linux cases", t => {
  const root = fixture(t);
  const ids = (...args) => {
    const r = run(root, "preflight", ...args, "--json");
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout).cases.map(c => c.id);
  };
  assert.ok(ids("--operation", "permission", "--os", "macos").includes("tcc-grant-follows-binary-path"));
  assert.ok(ids("--operation", "process", "--os", "macos").includes("tcc-orphan-becomes-responsible-process"));
  assert.ok(ids("--operation", "service", "--os", "linux").includes("systemctl-user-needs-runtime-dir"));
  assert.ok(ids("--runtime", "electron", "--operation", "permission", "--os", "macos").includes("electron-notification-permission-not-os"));
  assert.ok(ids("--operation", "service", "--os", "windows").length > 0, "Windows task cases stay reachable");
});

test("device preflight reaches the iOS and Android cases and desktop scopes never do", t => {
  const root = fixture(t);
  const cases = (...args) => {
    const r = run(root, "preflight", ...args, "--json");
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout).cases;
  };
  const android = cases("--operation", "device", "--os", "android", "--target", "adb");
  assert.ok(android.length > 0 && android.every(c => c.os.includes("android")));
  assert.ok(android.some(c => c.id === "android-adb-more-than-one-device"));
  assert.ok(cases("--operation", "device", "--os", "ios").some(c => c.id === "ios-simctl-booted-picks-one-of-several"));
  for (const os of ["windows", "macos", "linux"]) {
    const ids = cases("--operation", "device", "--target", "adb", "--os", os).map(c => c.id);
    assert.ok(!ids.some(id => id.startsWith("android-") || id.startsWith("ios")), os + ": " + ids.join(", "));
    const search = run(root, "search", "adb", "shell", "simctl", "--os", os);
    assert.doesNotMatch(search.stdout, /cases\/(ios|android)\//, os);
  }
  const ios = run(root, "search", "simctl", "booted", "--os", "ios", "--platform", "26.0 simulator");
  assert.match(ios.stdout, /ios-simctl-booted-picks-one-of-several/);
  // -x and old adb clients lose the exit status on any Android release, so a modern device keeps the case.
  const modern = run(root, "search", "adb", "shell", "exit", "--os", "android", "--platform", "android 14");
  assert.match(modern.stdout, /android-adb-shell-exit-status-zero-without-shell-protocol/);
  const conflict = run(root, "search", "adb", "--os", "android", "--platform", "ios");
  assert.equal(conflict.status, 2);
});

test("device preflight reaches the wave 2 device mechanisms", t => {
  const root = fixture(t);
  // Preflight returns the top 6, so each lookup names a target; the mechanism edge must be the
  // reason, which holds only while OPERATION_MAP.device lists the case's mechanism.
  const expect = [
    ["ios", "recordvideo", "ios-simctl-recordvideo-sigterm-wedges-recorder", "mechanism-simctl-recorder-finalizes-on-sigint"],
    ["ios", "launch", "ios-simctl-launch-running-app-drops-args", "mechanism-simctl-launch-reuses-running-process"],
    ["android", "exec", "android-exec-out-merges-stderr-and-exits-zero", "mechanism-adb-exec-raw-no-status"],
    ["android", "unmappable", "android-input-text-unmappable-chars-npe", "mechanism-input-text-virtual-keymap-only"],
    ["android", "avd", "android-avd-name-is-not-adb-serial", "mechanism-emulator-serial-from-console-port"],
    ["android", "keyguard", "android-keyguard-check-misses-screen-off", "mechanism-keyguard-skipped-without-lockscreen"],
    ["android", "incompatible", "android-install-failed-update-incompatible", "mechanism-package-signature-update-check"],
  ];
  for (const [os, target, id, mechanism] of expect) {
    const r = run(root, "preflight", "--operation", "device", "--os", os, "--target", target, "--json");
    assert.equal(r.status, 0, r.stderr);
    const hit = JSON.parse(r.stdout).cases.find(c => c.id === id);
    assert.ok(hit, id + " missing for --target " + target);
    assert.ok(hit.reason.includes("caused_by:" + mechanism), id + ": " + hit.reason.join(", "));
  }
  for (const os of ["windows", "macos", "linux"]) {
    const r = run(root, "preflight", "--operation", "device", "--os", os, "--json");
    assert.ok(!JSON.parse(r.stdout).cases.some(c => c.id.startsWith("android-") || c.id.startsWith("ios")), os);
  }
});
