---
title: "On macOS 27.2, an unbundled helper started under a GUI app registers in LaunchServices as that app and flashes its Dock icon"
description: "A desktop app's icon flashes in the Dock each time a short-lived helper starts somewhere below it in the process tree. Nothing fails and nothing is logged."
fp: {"id":"macos-unbundled-helper-registers-as-ancestor-app","category":"processes","os":["macos"],"versions":null,"applies":{"macos":">=27.2","session":["gui"]},"appliesSummary":"macos >=27.2 · session gui","verifiedOn":["macos 27.2 · first-party probe 2026-12-08"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-launchservices-parent-chain-identity","label":"launchservices parent chain identity"}],"fixes":[{"id":"workaround-checked-in-helper-bundle","label":"checked in helper bundle"},{"id":"workaround-reparent-to-launchd","label":"reparent to launchd"}],"unsafe":[],"refs":[{"url":"https://developer.apple.com/documentation/bundleresources/information-property-list/lsuielement","label":"developer.apple.com/documentation/bundleresources/information-property-list/lsuielement"},{"url":"https://developer.apple.com/documentation/bundleresources/information-property-list/lsbackgroundonly","label":"developer.apple.com/documentation/bundleresources/information-property-list/lsbackgroundonly"},{"url":"https://developer.apple.com/documentation/appkit/nsapplication/setactivationpolicy%28_%3A%29","label":"developer.apple.com/documentation/appkit/nsapplication/setactivationpolicy%28_%3A%29"},{"url":"https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html","label":"developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html"},{"url":"https://developer.apple.com/documentation/xpc","label":"developer.apple.com/documentation/xpc"},{"url":"https://github.com/apple-oss-distributions/xnu/blob/f6217f891ac0bb64f3d375211650a4c1ff8ca1ea/bsd/sys/proc_info_private.h#L63-L68","label":"apple-oss-distributions/xnu: bsd/sys/proc_info_private.h"},{"url":"https://github.com/apple-oss-distributions/xnu/blob/f6217f891ac0bb64f3d375211650a4c1ff8ca1ea/bsd/sys/proc_info_private.h#L155","label":"apple-oss-distributions/xnu: bsd/sys/proc_info_private.h"},{"url":"https://playwright.dev/docs/browsers#chromium-headless-shell","label":"playwright.dev/docs/browsers#chromium-headless-shell"},{"url":"https://github.com/goat-si/goat/pull/4444","label":"goat-si/goat#4444"}],"summary":"A desktop app's icon flashes in the Dock each time a short-lived helper starts somewhere below it in the process tree. Nothing fails and nothing is logged.","fixAnchor":"workaround","src":"cases/macos/processes/macos-unbundled-helper-registers-as-ancestor-app.md","related":[]}
---

## Symptom

A desktop app's icon flashes in the Dock each time a short-lived helper starts somewhere below it
in the process tree. Nothing fails and nothing is logged.

OBSERVED on macOS 27.2 (first-party, 2026-12-08): the helpers were unbundled executables such as
Playwright's `chrome-headless-shell`, started several levels below the app by a browser
automation subprocess. `lsappinfo` showed each one registered under the app's name and bundle ID.
Its type went `Foreground` and then `UIElement`, and the `Foreground` stage is the Dock tile. The
same program started from a plain terminal registered as itself, with `bundleID` NULL.

These versions are what was observed, not a documented Apple change. On macOS 26.6.2 every
variant below registered as the bare binary, and so did a local run of the probe below on
macOS 27.0 (arm64) under a host app that had checked in. macOS 27.1 was not tested, so the
case's applicability starts at 27.2, the only version seen to do this.

## Repro

Results on macOS 27.2, two launches per variant. The program is an unbundled executable that
checks in with LaunchServices, started below a running GUI app:

| how the program is started | LaunchServices identity | responsible | coalition |
|---|---|---|---|
| plain child | the app's name and bundle ID, `Foreground` > `UIElement` | inherited | same |
| environment reduced to PATH, HOME, TMPDIR | the app | inherited | same |
| without `__CFBundleIdentifier` | the app | inherited | same |
| `POSIX_SPAWN_SETSID` + `responsibility_spawnattrs_setdisclaim` | the app | self | same |
| `launchctl asuser` (execs in place, parent chain kept) | the app | inherited | same |
| child of an LSUIElement or LSBackgroundOnly bundle's executable that was not launched through LaunchServices, of the app's Electron Helper, or of the main binary run as Node | the app | inherited | same |
| double fork, so launchd is the parent | itself, bundleID NULL, `BackgroundOnly` > `UIElement` | inherited | same |
| `launchctl submit` (launchd job) | itself, bundleID NULL | self | other |
| child of a bundled LSUIElement or LSBackgroundOnly helper that checked itself in | the helper, `UIElement` or `BackgroundOnly` > `UIElement`, no `Foreground` stage | inherited (the app) | same |
| started later by a program that such a helper (LSBackgroundOnly) `execv`ed in place after checking in, also through `sh` or the main binary run as Node | the helper, `BackgroundOnly`, no `Foreground` stage | inherited (the app) | same |
| child of such a helper started with `open` | the helper | the helper | other |

The responsible column of the `launchctl asuser`, double fork and `launchctl submit` rows was read
with the probe below on macOS 27.0; the identity column is 27.2 throughout.

The probe below covers the first five rows plus the double fork and `launchctl submit`. It
starts a copy of itself that calls `NSApplicationLoad()` (which checks it in, standing in for the
real helper), then prints only the LaunchServices name, bundle ID and type, whether the child is
its own responsible process, whether it shares the probe's coalition, whether its parent is
launchd, and the child's environment variable names. It never prints arguments, values or pids.

```c
// ls-identity-probe.c: how a helper started under this process tree registers in LaunchServices.
// Prints only the LaunchServices name/bundleID/type, responsible self|inherited, coalition same|other,
// parent launchd|this tree and the child's environment variable NAMES. Never argv, values or pids.
#include <spawn.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <signal.h>
#include <unistd.h>
#include <sys/wait.h>
#include <libproc.h>
#ifndef POSIX_SPAWN_SETSID
#define POSIX_SPAWN_SETSID 0x0400
#endif
#define PROC_PIDCOALITIONINFO 20                       /* xnu bsd/sys/proc_info_private.h; not in the SDK */
struct proc_pidcoalitioninfo { uint64_t coalition_id[2]; uint64_t reserved[3]; };
extern int responsibility_spawnattrs_setdisclaim(posix_spawnattr_t *, int);    /* libquarantine */
extern pid_t responsibility_get_pid_responsible_for_pid(pid_t);
extern signed char NSApplicationLoad(void);           /* AppKit: checks the process in with LaunchServices */
extern char **environ;

static int child(const char *out) {
  NSApplicationLoad();
  FILE *f = fopen(out, "w"); if (!f) return 1;
  fprintf(f, "%d\n", getpid());
  for (char **e = environ; *e; e++) { const char *eq = strchr(*e, '='); fprintf(f, "%.*s ", eq ? (int)(eq - *e) : 0, *e); }
  fprintf(f, "\n"); fclose(f);
  sleep(4);
  return 0;
}
static uint64_t coalition(pid_t p) {
  struct proc_pidcoalitioninfo ci = {0};
  return proc_pidinfo(p, PROC_PIDCOALITIONINFO, 0, &ci, sizeof ci) == (int)sizeof ci ? ci.coalition_id[0] : 0;
}
static void ls_identity(pid_t p) {
  char cmd[160], line[512];
  snprintf(cmd, sizeof cmd, "/usr/bin/lsappinfo info -only name -only bundleid -only applicationtype %d", (int)p);
  FILE *f = popen(cmd, "r"); int any = 0;
  while (f && fgets(line, sizeof line, f)) {
    char *s;
    if ((s = strstr(line, " ASN:")) && line[0] == '"') { *s = 0; printf("  name=%s", line); any = 1; }
    if ((s = strstr(line, "bundleID="))) { if (!strncmp(s + 9, "[ NULL ]", 8)) printf(" bundleID=NULL"); else { s[strcspn(s, " \n")] = 0; printf(" %s", s); } }
    if ((s = strstr(line, "type="))) { s[strcspn(s, " \n")] = 0; printf(" %s", s); }
  }
  if (f) pclose(f);
  printf(any ? "\n" : "  not registered in LaunchServices\n");
}
static pid_t read_pid(const char *out, char *names, size_t n) {
  for (int i = 0; i < 40; i++) {                       /* up to 4 s for the child to start */
    FILE *f = fopen(out, "r"); int p = 0;
    if (f) { if (fscanf(f, "%d\n", &p) == 1 && fgets(names, (int)n, f)) { fclose(f); return p; } fclose(f); }
    usleep(100000);
  }
  return 0;
}
static void run(const char *label, const char *self, const char *out, char **env, short flags, int disclaim, const char *wrap) {
  char uid[16]; snprintf(uid, sizeof uid, "%d", (int)getuid());
  char jl[64]; snprintf(jl, sizeof jl, "fp.ls-identity-probe.%d", (int)getpid());
  char *a_plain[] = {(char *)self, "child", (char *)out, 0};
  char *a_asuser[] = {"/bin/launchctl", "asuser", uid, (char *)self, "child", (char *)out, 0};
  char *a_submit[] = {"/bin/launchctl", "submit", "-l", jl, "--", (char *)self, "child", (char *)out, 0};
  char **argv = !wrap || !strcmp(wrap, "doublefork") ? a_plain : !strcmp(wrap, "asuser") ? a_asuser : a_submit;
  unlink(out);
  posix_spawnattr_t at; posix_spawnattr_init(&at);
  if (flags) posix_spawnattr_setflags(&at, flags);
  if (disclaim) responsibility_spawnattrs_setdisclaim(&at, 1);
  pid_t sp; int rc = 0;
  if (wrap && !strcmp(wrap, "doublefork")) {         /* the middle process exits, so launchd adopts the child */
    sp = fork();
    if (sp == 0) { pid_t g; _exit(posix_spawn(&g, argv[0], 0, &at, argv, env) ? 1 : 0); }
    if (sp < 0) rc = 1;
  } else rc = posix_spawn(&sp, argv[0], 0, &at, argv, env);
  posix_spawnattr_destroy(&at);
  printf("%s\n", label);
  if (rc) { printf("  spawn failed: %s\n", strerror(rc)); return; }
  char names[8192] = "";
  pid_t p = read_pid(out, names, sizeof names);
  if (!p) { printf("  child did not report\n"); }
  else {
    usleep(1000000);                                   /* let the check-in settle */
    ls_identity(p);
    struct proc_bsdinfo bi = {0}; proc_pidinfo(p, PROC_PIDTBSDINFO, 0, &bi, sizeof bi);
    printf("  responsible=%s coalition=%s parent=%s\n", responsibility_get_pid_responsible_for_pid(p) == p ? "self" : "inherited",
           coalition(p) == coalition(getpid()) ? "same" : "other", bi.pbi_ppid == 1 ? "launchd" : "this tree");
    printf("  env names: %s\n", names);
    kill(p, SIGTERM);
  }
  if (wrap && !strcmp(wrap, "submit")) {
    char *rm[] = {"/bin/launchctl", "remove", jl, 0}; pid_t r;
    if (!posix_spawn(&r, rm[0], 0, 0, rm, environ)) waitpid(r, 0, 0);
  }
  waitpid(sp, 0, 0);
}
int main(int argc, char **argv) {
  if (argc == 3 && !strcmp(argv[1], "child")) return child(argv[2]);
  char self[PROC_PIDPATHINFO_MAXSIZE]; proc_pidpath(getpid(), self, sizeof self);
  if (argc == 2) {                                     /* host mode: bundled copy started with open */
    snprintf(self, sizeof self, "%s", argv[1]);        /* the unbundled copy to start */
    NSApplicationLoad();                               /* check the host app in first, as a real GUI app has */
  }
  char out[1024]; snprintf(out, sizeof out, "%s/fp-ls-identity-probe.%d", getenv("TMPDIR") ? getenv("TMPDIR") : "/tmp", (int)getpid());
  char p[4096], h[1024], t[1024];
  snprintf(p, sizeof p, "PATH=%s", getenv("PATH") ? getenv("PATH") : "/usr/bin:/bin");
  snprintf(h, sizeof h, "HOME=%s", getenv("HOME") ? getenv("HOME") : "/");
  snprintf(t, sizeof t, "TMPDIR=%s", getenv("TMPDIR") ? getenv("TMPDIR") : "/tmp");
  char *small[] = {p, h, t, 0};
  int n = 0; for (char **e = environ; *e; e++) n++;
  char **nobundle = calloc(n + 1, sizeof *nobundle); int k = 0;
  for (char **e = environ; *e; e++) if (strncmp(*e, "__CFBundleIdentifier=", 21)) nobundle[k++] = *e;
  printf("probe itself: responsible=%s\n", responsibility_get_pid_responsible_for_pid(getpid()) == getpid() ? "self" : "inherited");
  for (int i = 0; i < 2; i++) {
    run("plain posix_spawn", self, out, environ, 0, 0, 0);
    run("env reduced to PATH/HOME/TMPDIR", self, out, small, 0, 0, 0);
    run("POSIX_SPAWN_SETSID + disclaim", self, out, environ, POSIX_SPAWN_SETSID, 1, 0);
    run("without __CFBundleIdentifier", self, out, nobundle, 0, 0, 0);
    run("launchctl asuser", self, out, environ, 0, 0, "asuser");
    run("double fork (reparented to launchd)", self, out, environ, 0, 0, "doublefork");
    run("launchctl submit (launchd job)", self, out, environ, 0, 0, "submit");
  }
  unlink(out);
  return 0;
}
```

Build it, then run it with a running, checked-in GUI app among its ancestors. On macOS 27.0 an
app that was launched but had not checked in yet lent its identity to the first child that did,
which is why host mode checks the host in first. A shell with no app ancestor is the control.

```sh
D=~/.cache/fp-ls-identity && mkdir -p "$D/Host.app/Contents/MacOS" && cd "$D"
clang -Wall -O1 ls-identity-probe.c -framework AppKit -o ls-identity-probe   # file saved from the block above
./ls-identity-probe                                       # control: this shell's own ancestry
cp ls-identity-probe Host.app/Contents/MacOS/Host          # host mode: a minimal GUI app as the ancestor
plutil -create xml1 Host.app/Contents/Info.plist
plutil -insert CFBundleIdentifier -string dev.example.ls-identity-host Host.app/Contents/Info.plist
plutil -insert CFBundleExecutable -string Host Host.app/Contents/Info.plist
plutil -insert CFBundlePackageType -string APPL Host.app/Contents/Info.plist
codesign -s - --force Host.app
open -W -n --stdout "$D/host.txt" --stderr "$D/host-err.txt" Host.app --args "$D/ls-identity-probe"
cat host.txt
```

The probe samples the type once, after about a second, so it misses the brief `Foreground` stage.
To catch sub-second registrations while the helper starts, listen and keep only the notification
name, pid, type, bundle ID and coalition (`LSDisplayName` can carry a process title, so it is
dropped):

```sh
lsappinfo listen +all forever | perl -ne '$|=1; next unless /^Notification: (\w+)/; my $n=$1;
  my %f=(/"(pid|ApplicationType|CFBundleIdentifier|LSApplicationCoalitionIDKey)"=("[^"]*"|[^,} ]+)/g);
  print join(" ", $n, map {"$_=$f{$_}"} sort keys %f), "\n" if %f'
```

For a single pid, `lsappinfo info -only name -only bundleid -only applicationtype <pid>` prints the
identity. On macOS 27.0 `-only type` printed `type=[ NULL ]`; the key is `applicationtype`.

## Cause

INFERRED from the variants: on macOS 27.2 LaunchServices registers a check-in from an unbundled
executable under the nearest registered app process on its live parent chain. Coalition does not
decide it: the double fork keeps the coalition and changes the identity. Responsibility does not
either: `setsid` plus disclaim makes the child its own responsible process and the identity stays
the app's. The environment, including `__CFBundleIdentifier`, plays no part. An unregistered
bundle executable in between does not count, and a helper that checked itself in does.

The app's Info.plist has no `LSUIElement`, so a process registered as the app first appears as a
`Foreground` app, and that is the Dock tile. The helper then drops to `UIElement`, so a helper
that lives for a second leaves only a flash.

## Workaround

- Preferred: start the unbundled program from a small helper bundle whose Info.plist sets
  `LSUIElement` or `LSBackgroundOnly`. The helper checks itself in before it starts the program:
  `[NSApplication sharedApplication]`, then `setActivationPolicy:` with
  `NSApplicationActivationPolicyAccessory` or `NSApplicationActivationPolicyProhibited`. It stays
  a plain child of the app, so the app can still wait on it and the program's responsible process
  (its privacy grants) stays the app. The program registers under the helper's identity, without a
  `Foreground` stage.
- The helper can also check itself in and then `execv` the long-lived program that starts the
  unbundled ones (a server, an agent supervisor) in place. On 27.2 the registration stays on the pid
  after the exec, so the app keeps waiting on the same process and gets its exit code, and every
  program started below it later registers under the helper.
- Cheap alternative: double fork, so the program's parent is launchd. It registers as itself and
  (on 27.0) its responsible process stayed the app, but the app can no longer `waitpid` it; supervise it
  through a pipe that reaches EOF at exit, or a kqueue `EVFILT_PROC` watch.
- Own coalition: run the work as a launchd job (`launchctl submit`, a LaunchAgent, `SMAppService`)
  or an XPC service. It registers as itself, and it becomes its own responsible process, so it
  needs its own privacy grants. Opening the helper bundle with `open` fixes the identity the same
  way and moves responsibility the same way.
- These do not help on 27.2: reducing the environment, removing `__CFBundleIdentifier`,
  `POSIX_SPAWN_SETSID` with responsibility disclaim, `launchctl asuser`, an LSUIElement bundle's
  executable started as a plain child without checking in, and the app's Electron Helper or main
  binary run as Node.
- The app-side fix that prompted this case: GOAT 2 starts its host through a nested LSBackgroundOnly
  helper bundle whose executable checks in and then `execv`s the host in place
  ([goat-si/goat#4444](https://github.com/goat-si/goat/pull/4444), squash `902441e8ab`). On macOS
  27.2, three Playwright `chromium.launch({headless:true})` runs started directly gave 4
  registrations as the app, each with a `Foreground` stage. Started below the helper they gave 3
  registrations as the helper (`BackgroundOnly` > `UIElement`), with no `Foreground` stage. The
  responsible process stayed the app in both.
- `macos-electron-node-process-title-dock-icon` is a different path to a Dock tile: a Node-mode
  child of the app's own binary that sets `process.title`.

## Sources

- [developer.apple.com/documentation/bundleresources/information-property-list/lsuielement](https://developer.apple.com/documentation/bundleresources/information-property-list/lsuielement)
- [developer.apple.com/documentation/bundleresources/information-property-list/lsbackgroundonly](https://developer.apple.com/documentation/bundleresources/information-property-list/lsbackgroundonly)
- [developer.apple.com/documentation/appkit/nsapplication/setactivationpolicy%28_%3A%29](https://developer.apple.com/documentation/appkit/nsapplication/setactivationpolicy%28_%3A%29)
- [developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html)
- [developer.apple.com/documentation/xpc](https://developer.apple.com/documentation/xpc)
- [apple-oss-distributions/xnu: bsd/sys/proc_info_private.h](https://github.com/apple-oss-distributions/xnu/blob/f6217f891ac0bb64f3d375211650a4c1ff8ca1ea/bsd/sys/proc_info_private.h#L63-L68)
- [apple-oss-distributions/xnu: bsd/sys/proc_info_private.h](https://github.com/apple-oss-distributions/xnu/blob/f6217f891ac0bb64f3d375211650a4c1ff8ca1ea/bsd/sys/proc_info_private.h#L155)
- [playwright.dev/docs/browsers#chromium-headless-shell](https://playwright.dev/docs/browsers#chromium-headless-shell)
- [goat-si/goat#4444](https://github.com/goat-si/goat/pull/4444)
