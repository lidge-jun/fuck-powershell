import test from "node:test";
import assert from "node:assert/strict";
import { parsePlatform, satisfies, parseRange, evaluate, normalizeCase, summarizeApplicability, PlatformConflict } from "../scripts/lib/platform.mjs";

const kase = (os, applies = {}) => normalizeCase({ os, applies });
const verdict = (c, text, os) => evaluate(c, parsePlatform(text, os));

test("version ranges: comparators, alternatives, missing components", () => {
  assert.equal(satisfies("15.4", ">=15 <26"), true);
  assert.equal(satisfies("26.0", ">=15 <26"), false);
  assert.equal(satisfies("26", "=26.0"), true);
  assert.equal(satisfies("14", "14"), true);
  assert.equal(satisfies("13.1", "<12 || >=13"), true);
  assert.equal(satisfies("12.5", "<12 || >=13"), false);
  assert.equal(satisfies("1.2", "any"), true);
  assert.throws(() => parseRange(">=banana"), /range/);
  assert.throws(() => parseRange(""), /range/);
});

test("platform grammar binds only unambiguous facts", () => {
  const ubuntu = parsePlatform("ubuntu 24.04");
  assert.equal(ubuntu.os, "linux");
  assert.deepEqual(ubuntu.distro, { name: "ubuntu", version: "24.04" });
  const linux = parsePlatform("linux 24.04");
  assert.equal(linux.os, "linux");
  assert.equal(linux.kernel, null);
  assert.equal(linux.distro, null);
  assert.deepEqual(linux.ignored, ["24.04"]);
  const darwin = parsePlatform("darwin 24.1");
  assert.equal(darwin.os, "macos");
  assert.equal(darwin.macos, null);
  assert.deepEqual(darwin.ignored, ["24.1"]);
  assert.equal(parsePlatform("macos 15.4").macos, "15.4");
  assert.equal(parsePlatform("15.4", "macos").macos, "15.4");
  assert.equal(parsePlatform("26200", "windows").windows, "26200");
  const mac = parsePlatform("15.4 arm64 zsh", "macos");
  assert.deepEqual([mac.macos, mac.arch, mac.shell], ["15.4", "arm64", "zsh"]);
  const wsl = parsePlatform("wsl ubuntu 24.04 kernel 5.15 x86_64");
  assert.deepEqual([wsl.os, wsl.env, wsl.distro.name, wsl.kernel, wsl.arch], ["linux", ["wsl"], "ubuntu", "5.15", "x64"]);
  const explicit = parsePlatform("cgroup2 kernel=6.8 distro=ubuntu-24.04 init=systemd-255 libc=glibc-2.39");
  assert.deepEqual(explicit.features, ["cgroup2"]);
  assert.equal(explicit.kernel, "6.8");
  assert.deepEqual(explicit.distro, { name: "ubuntu", version: "24.04" });
  assert.deepEqual(explicit.init, { name: "systemd", version: "255" });
  assert.deepEqual(explicit.libc, { name: "glibc", version: "2.39" });
  const words = parsePlatform("glibc 2.39 xorg aarch64 systemd 255");
  assert.deepEqual([words.libc, words.session, words.arch, words.init], [{ name: "glibc", version: "2.39" }, "x11", "arm64", { name: "systemd", version: "255" }]);
  assert.equal(parsePlatform("", null).os, null);
});

test("platform conflicts are input errors", () => {
  for (const [text, os] of [["macos linux"], ["macos", "linux"], ["macos=15.4", "linux"], ["zsh bash"], ["ubuntu 24.04 macos"], ["x64 arm64"], ["alpine", "macos"]]) {
    assert.throws(() => parsePlatform(text, os), PlatformConflict, text + " / " + os);
  }
});

test("three-valued matching excludes only contradictions", () => {
  const win = kase(undefined);
  const macBounded = kase(["macos"], { macos: ">=15 <26" });
  assert.deepEqual(verdict(macBounded, "", "macos"), { verdict: "unknown", unknown: ["macos"], mismatch: [] });
  assert.deepEqual(verdict(macBounded, "macos 26.1"), { verdict: "mismatch", unknown: [], mismatch: ["macos"] });
  assert.equal(verdict(macBounded, "macos 15.4").verdict, "match");
  assert.deepEqual(verdict(win, "", "macos").mismatch, ["os"]);
  assert.equal(verdict(win, "", "windows").verdict, "match");

  const ubuntu = kase(["linux"], { distro: ["ubuntu >=22.04"] });
  assert.deepEqual(verdict(ubuntu, "ubuntu").unknown, ["distro"]);
  assert.equal(verdict(ubuntu, "ubuntu 20.04").verdict, "mismatch");
  assert.equal(verdict(ubuntu, "ubuntu 24.04").verdict, "match");
  assert.deepEqual(verdict(ubuntu, "mint 21").unknown, ["distro"]);
  assert.deepEqual(verdict(ubuntu, "alpine 3.20").mismatch, ["distro"]);
  assert.deepEqual(verdict(ubuntu, "gentoo", "linux").unknown, ["distro"]);
  assert.deepEqual(verdict(ubuntu, "", "linux").unknown, ["distro"]);
  assert.equal(verdict(kase(["linux"], { distro: ["debian"] }), "ubuntu 24.04").verdict, "unknown");
  assert.equal(verdict(kase(["linux"], { distro: ["ubuntu"] }), "ubuntu").verdict, "match");

  const multi = kase(["macos", "linux"], { macos: ">=14" });
  assert.equal(verdict(multi, "", "linux").verdict, "match");
  assert.deepEqual(verdict(multi, "arm64").unknown, ["os", "macos"]);

  const selinux = kase(["linux"], { lsm: ["selinux"] });
  assert.deepEqual(verdict(selinux, "ubuntu apparmor").unknown, ["lsm"]);
  assert.equal(verdict(selinux, "fedora selinux").verdict, "match");

  const musl = kase(["linux"], { libc: ["musl"], arch: ["x64"] });
  assert.deepEqual(verdict(musl, "alpine 3.20 glibc arm64").mismatch, ["libc", "arch"]);
  assert.equal(verdict(musl, "alpine musl x64").verdict, "match");

  assert.equal(verdict(kase(["linux"], { session: ["gui"] }), "wayland", "linux").verdict, "match");
  assert.deepEqual(verdict(kase(["linux"], { session: ["wayland"] }), "gui", "linux").unknown, ["session"]);
  assert.deepEqual(verdict(kase(["linux"], { session: ["gui"] }), "headless", "linux").mismatch, ["session"]);
  assert.deepEqual(verdict(kase(["linux"], { env: ["wsl"] }), "ubuntu 24.04").unknown, ["env"]);
});

test("applicability summary is empty for default Windows cases", () => {
  assert.equal(summarizeApplicability(kase(undefined)), "");
  assert.equal(summarizeApplicability(kase(["macos"], { macos: ">=15 <26", arch: ["arm64"] })), "macos >=15 <26 · arch arm64");
  assert.equal(summarizeApplicability(kase(["macos", "linux"], { distro: ["ubuntu >=22.04", "debian"], libc: ["musl"] })),
    "macos · linux · distro ubuntu >=22.04, debian · libc musl");
});

