---
title: "new URL(...).pathname of a file: URL is '/D:/a/...' on Windows, so bun and node cannot open the script you just resolved"
description: "A test that spawns a sibling CLI script exits 1 on Windows only, and the assertion that catches it says nothing useful:"
fp: {"id":"file-url-pathname-drive-slash","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"},{"id":"error-exit-code-leak","label":"exit code leak"}],"mechanisms":[{"id":"mechanism-file-url-scheme-path","label":"file url scheme path"}],"fixes":[{"id":"workaround-file-url-to-path","label":"file url to path"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33590540220","label":"github.com/lidge-jun/opencodex/actions/runs/33590540220"},{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33941712300","label":"github.com/lidge-jun/opencodex/actions/runs/33941712300"},{"url":"https://github.com/lidge-jun/opencodex/pull/3610","label":"lidge-jun/opencodex#3610"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/76fd5277d49e80e00298a1a5de240814feeb7339","label":"lidge-ai/ima2-gen@76fd5277d4"}],"summary":"A test that spawns a sibling CLI script exits 1 on Windows only, and the assertion that catches it says nothing useful:","fixAnchor":"workaround","src":"cases/windows/env-paths/file-url-pathname-drive-slash.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

A test that spawns a sibling CLI script exits 1 on Windows only, and the assertion that catches
it says nothing useful:

```
(fail) dev version bump rule > the CLI rewrites only the version line
error: expect(received).toBe(expected)
Expected: 0
Received: 1
```

Worse, the case that expected a nonzero exit for malformed input stayed green: it read the
load failure as a correct rejection. Three real cases red, one false green, no message.

## Repro

```js
// tests/x.test.ts
const CLI = new URL("../scripts/tool.ts", import.meta.url).pathname;
console.log(CLI);
Bun.spawnSync(["bun", CLI]).exitCode;   // 1 on Windows
```

```powershell
PS> bun test x.test.ts
/D:/a/repo/scripts/tool.ts
```

`node` behaves the same: `error: Cannot find module '/D:/a/repo/scripts/tool.ts'`.

## Cause

A `file:` URL on Windows is `file:///D:/a/repo/scripts/tool.ts`. The URL's `pathname` is
everything after the authority, so it starts with a slash and the drive letter is just the
first path segment: `/D:/a/repo/...`. That is a valid URL path and an invalid Windows path.
On POSIX the two representations coincide, which is why the shortcut survives every other
platform.

`import.meta.url`, `import.meta.resolve`, and `new URL(specifier, base)` all produce URLs;
they are not paths. Only `fileURLToPath` performs the conversion, and it also decodes
percent-escapes (`%20`) that `pathname` would leave in place.

## Workaround

```ts
import { fileURLToPath } from "node:url";
const CLI = fileURLToPath(new URL("../scripts/tool.ts", import.meta.url));
Bun.spawnSync([process.execPath, CLI, ...args]);
```

Two habits close the false-green gap too: include the child's stderr in the assertion message
so an exit code comes with its reason, and assert the specific rejection text in negative
cases rather than "any nonzero exit".

Sibling cases: `file-url-encodes-backslash` (the reverse conversion), `esm-is-main-file-url`
and `dynamic-import-needs-file-url` (where a path must become a URL).

## Repeated occurrence: quota-reset child probes

OpenCodex's post-merge Windows run 33941712300 repeated this in two new tests:
`quota-reset-seen-store.test.ts` generated a dynamic import from `.pathname`
(empty stdout, expected `true`), while `quota-reset-observation.test.ts` passed
`.pathname` as the child script argument (exit 1). Neither assertion exposed
the child's stderr. The final passing Windows verification is separate from
that baseline; PR #3610 carries the correction and its verification status.

The two consumers require different representations: preserve `new URL(...).href`
for `import()`, but use `fileURLToPath` for the spawn script argument. Do not
repair both by stripping the leading slash or by turning the import URL into a
drive-prefixed specifier. Use `process.execPath` and consume stdout, stderr, and
the exit promise together; assert exit zero before interpreting stdout.

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/33590540220](https://github.com/lidge-jun/opencodex/actions/runs/33590540220)
- [github.com/lidge-jun/opencodex/actions/runs/33941712300](https://github.com/lidge-jun/opencodex/actions/runs/33941712300)
- [lidge-jun/opencodex#3610](https://github.com/lidge-jun/opencodex/pull/3610)
- [lidge-ai/ima2-gen@76fd5277d4](https://github.com/lidge-ai/ima2-gen/commit/76fd5277d49e80e00298a1a5de240814feeb7339)
