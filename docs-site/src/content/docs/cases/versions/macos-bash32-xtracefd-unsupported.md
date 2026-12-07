---
title: "Bash 3.2 sends xtrace to stderr instead of BASH_XTRACEFD"
description: "OBSERVED on macOS system Bash 3.2.57: a test expected one trace line but got zero; the trace file was empty and xtrace appeared on stderr."
fp: {"id":"macos-bash32-xtracefd-unsupported","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#3363"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-old-bash-missing-xtracefd","label":"old bash missing xtracefd"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/3363","label":"goat-si/goat#3363"},{"url":"https://github.com/goat-si/goat/commit/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3","label":"goat-si/goat@6c3f046c00"},{"url":"https://github.com/goat-si/goat/blob/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3/packages/ssh/src/runtimeFactsScripts.test.ts#L445-L450","label":"goat-si/goat: packages/ssh/src/runtimeFactsScripts.test.ts"}],"summary":"OBSERVED on macOS system Bash 3.2.57: a test expected one trace line but got zero; the trace file was empty and xtrace appeared on stderr.","fixAnchor":"workaround","src":"cases/macos/versions/macos-bash32-xtracefd-unsupported.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]}]}
---

## Symptom

OBSERVED on macOS system Bash 3.2.57: a test expected one trace line but got zero; the trace file was empty and xtrace appeared on stderr.

## Repro

```bash
# Run under /bin/bash 3.2; illustrative, not run for this draft.
exec 9>trace.log
BASH_XTRACEFD=9
set -x
: test
set +x
```

## Cause

BASH_XTRACEFD support arrived in Bash 4.1. In 3.2 the assignment does not redirect tracing, so an assertion that counts lines on fd 9 reads an empty file.

## Workaround

The cited test redirects stderr to the trace file instead. This also captures other stderr, so isolate the traced command or filter the output. Alternatively use a compatible newer Bash and select it explicitly.

## Sources

- [goat-si/goat#3363](https://github.com/goat-si/goat/issues/3363)
- [goat-si/goat@6c3f046c00](https://github.com/goat-si/goat/commit/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3)
- [goat-si/goat: packages/ssh/src/runtimeFactsScripts.test.ts](https://github.com/goat-si/goat/blob/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3/packages/ssh/src/runtimeFactsScripts.test.ts#L445-L450)
