---
title: "Spreading {...env, PATH} leaves the old Path sitting next to it"
description: "JS code overrides PATH for a child process: {...process.env, PATH: shimDir}. On Windows the child sometimes resolves tools from the ORIGINAL path anyway — the shim directory is ignored, intermittently, depending on…"
fp: {"id":"env-path-vs-PATH-casing","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-env-casing","label":"env casing"}],"fixes":[{"id":"workaround-env-remerge","label":"env remerge"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/371aa579d61c5772a26c55ecfb907ca4541a5320","label":"lidge-jun/opencodex@371aa579d6"},{"url":"https://github.com/lidge-jun/opencodex/actions/runs/35816090505","label":"github.com/lidge-jun/opencodex/actions/runs/35816090505"},{"url":"https://github.com/lidge-jun/opencodex/pull/5634","label":"lidge-jun/opencodex#5634"},{"url":"https://github.com/goat-si/goat/pull/4150","label":"goat-si/goat#4150"},{"url":"https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-engine-acp/src/probe_support.rs#L405-L420","label":"goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-acp/src/probe_support.rs#L398-L411","label":"goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L66","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L81","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md"},{"url":"https://github.com/goat-si/goat/commit/d8798dd7e9ae0de05a8b152ccfaca8d7bf2a503d","label":"goat-si/goat@d8798dd7e9"},{"url":"https://github.com/lidge-jun/opencodex/commit/51d9c56210f73c4c3069f7e5c5fa7ef308900144","label":"lidge-jun/opencodex@51d9c56210"}],"summary":"JS code overrides PATH for a child process: {...process.env, PATH: shimDir}. On Windows the child sometimes resolves tools from the ORIGINAL path anyway — the shim directory is ignored, intermittently, depending on…","fixAnchor":"workaround","src":"cases/windows/env-paths/env-path-vs-PATH-casing.md","related":[]}
---

## Symptom

JS code overrides PATH for a child process: `{...process.env, PATH: shimDir}`.
On Windows the child sometimes resolves tools from the ORIGINAL path anyway —
the shim directory is ignored, intermittently, depending on which library reads
the env.

## Repro

```js
// Windows: process.env has key "Path" (registry casing)
const env = { ...process.env, PATH: "C:\\shims" };
// env now has BOTH "Path" (inherited) and "PATH" (yours).
// Consumers reading env.Path, or iterating keys first-match, use the old list.
```

## Cause

Windows environment variable NAMES are case-insensitive, but JS objects are
case-sensitive. The inherited key is usually `Path`; adding `PATH` creates a
duplicate rather than replacing it. Which one wins depends on the consumer —
CreateProcess dedupes one way, Node libraries another.

## Workaround

- Find the existing key case-insensitively and overwrite THAT key:
  `const k = Object.keys(env).find(x => x.toUpperCase()==="PATH") ?? "PATH"`.
- Never introduce a second casing into a copied env (the referenced fix's
  lookup() does exactly this).

## 2026-09-23 first-party CI occurrence

In OpenCodex's `tests/server/proxy-env.test.ts`, a table assigned `ALL_PROXY`
and `all_proxy` to different proxy URLs, including a SOCKS-only expectation.
Windows treats the names as one variable, so the later assignment replaced the
earlier one and the SOCKS proxy was absent. CI run 35816090505 exposed it on
`windows-latest`; PR #5634 makes the Windows assertion match the collapsed
environment instead of skipping the test.

## 2026-12-07 first-party Rust occurrence (GOAT 2)

The same trap without JavaScript. GOAT 2 keeps a child's environment in a
`BTreeMap<String, String>`, and when a provider CLI fails to start it checks whether
the binary exists in order to classify the failure. That check read
`env.get("PATH").unwrap_or("/usr/bin:/bin")`: a case-sensitive key on a map whose key
was spelled `Path`. On PC1 the check therefore searched `/usr/bin:/bin`, and spawn
failures were classified against a POSIX PATH. PATHEXT was read the same way.

How Windows spells it (OBSERVED on Devin's clean Windows Server 2022): `Path` in the
process environment, in HKCU (REG_EXPAND_SZ), in HKLM (REG_SZ) and in a scheduled
task's environment. PATHEXT exists only in HKLM.

`std::env::var("PATH")` is case-insensitive on Windows because it asks the OS. The
trap appears once the environment is copied into your own map. PR #4150 looks the
name up exactly, then, on Windows, as the first key equal to it ignoring ASCII case.

## Sources

- [lidge-jun/opencodex@371aa579d6](https://github.com/lidge-jun/opencodex/commit/371aa579d61c5772a26c55ecfb907ca4541a5320)
- [github.com/lidge-jun/opencodex/actions/runs/35816090505](https://github.com/lidge-jun/opencodex/actions/runs/35816090505)
- [lidge-jun/opencodex#5634](https://github.com/lidge-jun/opencodex/pull/5634)
- [goat-si/goat#4150](https://github.com/goat-si/goat/pull/4150)
- [goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs](https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-engine-acp/src/probe_support.rs#L405-L420)
- [goat-si/goat: crates/goat2-engine-acp/src/probe_support.rs](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/crates/goat2-engine-acp/src/probe_support.rs#L398-L411)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L66)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L81)
- [goat-si/goat@d8798dd7e9](https://github.com/goat-si/goat/commit/d8798dd7e9ae0de05a8b152ccfaca8d7bf2a503d)
- [lidge-jun/opencodex@51d9c56210](https://github.com/lidge-jun/opencodex/commit/51d9c56210f73c4c3069f7e5c5fa7ef308900144)
