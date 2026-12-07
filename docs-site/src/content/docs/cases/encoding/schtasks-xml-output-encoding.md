---
title: "schtasks XML output can corrupt task identity when captured using the wrong encoding"
description: "OBSERVED: commit 52ec0a5 reports that on a Chinese Windows host with code page 936, a CJK account name in captured task XML became U+FFFD when decoded as UTF-8. The repair of a task the application had created failed…"
fp: {"id":"schtasks-xml-output-encoding","category":"encoding","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-schtasks-output-encoding","label":"schtasks output encoding"}],"fixes":[{"id":"workaround-explicit-subprocess-encoding","label":"explicit subprocess encoding"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/52ec0a5e76a751769095589d78f157bbd2dd7d1b","label":"lidge-jun/opencodex@52ec0a5e76"},{"url":"https://github.com/lidge-jun/opencodex/blob/52ec0a5e76a751769095589d78f157bbd2dd7d1b/src/service/windows-scheduler.ts#L16-L56","label":"lidge-jun/opencodex: src/service/windows-scheduler.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/52ec0a5e76a751769095589d78f157bbd2dd7d1b/tests/windows/windows-scheduler-install-verification.test.ts#L53-L86","label":"lidge-jun/opencodex: tests/windows/windows-scheduler-install-verification.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/b14b741dc2ac22334565cba404c8eec4c2c28277","label":"lidge-jun/opencodex@b14b741dc2"},{"url":"https://github.com/lidge-jun/opencodex/blob/b14b741dc2ac22334565cba404c8eec4c2c28277/src/service.ts#L1994-L2016","label":"lidge-jun/opencodex: src/service.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/83a21cc71fd850c9dbea7bed67eaad717b445282","label":"lidge-jun/opencodex@83a21cc71f"},{"url":"https://github.com/lidge-jun/opencodex/blob/83a21cc71fd850c9dbea7bed67eaad717b445282/src/service-manager-probe.ts#L65-L75","label":"lidge-jun/opencodex: src/service-manager-probe.ts"}],"summary":"OBSERVED: commit 52ec0a5 reports that on a Chinese Windows host with code page 936, a CJK account name in captured task XML became U+FFFD when decoded as UTF-8. The repair of a task the application had created failed…","fixAnchor":"workaround","src":"cases/windows/encoding/schtasks-xml-output-encoding.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"redirected-ps-output-mojibake","category":"encoding","title":"capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage","os":["windows"]},{"id":"oss-outfile-bom","category":"encoding","title":"Out-File writes UTF-16; your POSIX tools read garbage","os":["windows"]}]}
---

## Symptom

OBSERVED: commit 52ec0a5 reports that on a Chinese Windows host with code page 936, a CJK account name in captured task XML became U+FFFD when decoded as UTF-8. The repair of a task the application had created failed with: “Task Scheduler registration is not a recognized legacy OpenCodex definition; it was preserved for manual review.” The same commit reports fresh installs rolling back during verification. Its regression test uses explicit CP936 bytes; it is a fixture, not a recording of a new live Windows run.

A separate incident, described in commit b14b741, reports that a profile path with characters outside the code page came back as `C:\Users\???\...` and installation rolled back. The commit attributes this to substitution before capture; that is distinct from decoding intact CP936 bytes incorrectly.

## Repro

On Windows with Node installed, select an existing task whose XML contains non-ASCII text. Run this from a console in the context to investigate, replacing the task name with its actual name. It queries only; it does not create or change the task.

```powershell
@'
const { spawnSync } = require('node:child_process');
const name = process.argv[2];
const r = spawnSync('schtasks.exe', ['/query', '/tn', name, '/xml']);
if (r.error) throw r.error;
if (r.status !== 0) throw new Error(`query failed: ${r.status}; stderr hex=${r.stderr.toString('hex')}`);
console.log('first bytes:', r.stdout.subarray(0, 32).toString('hex'));
console.log('UTF-8 view:', r.stdout.toString('utf8'));
'@ | Set-Content -Encoding ASCII "$env:TEMP\inspect-task-xml.js"
node "$env:TEMP\inspect-task-xml.js" 'TaskName'
```

Compare the displayed XML value and raw bytes with the known task definition. On the reported 936 configuration, UTF-8 decoding of CP936 name bytes produces replacement characters; a CP936 decoder recovers representable characters. Results depend on the actual output encoding and task content. A UTF-16LE BOM or alternating NULs indicates a different decoding path; do not assume all installations emit the same bytes. An earlier probe commit assumed UTF-16LE, while the later incident explicitly records legacy-code-page output.

## Cause

The captured stream's encoding need not match the encoding expected by the parent or indicated by the task document. INFERRED: XML being structured does not guarantee that a subprocess pipe contains the same byte encoding as the stored XML. A decoder that replaces invalid UTF-8 throws away the original bytes, so comparisons fail after apparently successful task registration.

There are two loss points: a mismatch can corrupt otherwise recoverable output during decoding, whereas the b14b741 incident attributes question marks to conversion before bytes reached the parent. Choosing another decoder cannot reconstruct characters already substituted by the producer.

## Workaround

Capture raw bytes first and identify the actual output encoding for the process context, including BOMs where present. Decode strictly using a known encoding and validate the result before comparing XML values. A locale-derived code page or a UTF-8 validity check is only a heuristic: neither proves the encoding, and valid byte sequences can be ambiguous. Handle stderr independently.

Where loss has already happened, obtain the definition through a Unicode-preserving Task Scheduler API or another verified Unicode-safe route. For ownership decisions use independently resolved, exact identities such as SIDs and fail closed if the source remains ambiguous. Do not treat replacement characters as unrestricted wildcards: distinct accounts can collapse to the same spelling.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@52ec0a5e76](https://github.com/lidge-jun/opencodex/commit/52ec0a5e76a751769095589d78f157bbd2dd7d1b)
- [lidge-jun/opencodex: src/service/windows-scheduler.ts](https://github.com/lidge-jun/opencodex/blob/52ec0a5e76a751769095589d78f157bbd2dd7d1b/src/service/windows-scheduler.ts#L16-L56)
- [lidge-jun/opencodex: tests/windows/windows-scheduler-install-verification.test.ts](https://github.com/lidge-jun/opencodex/blob/52ec0a5e76a751769095589d78f157bbd2dd7d1b/tests/windows/windows-scheduler-install-verification.test.ts#L53-L86)
- [lidge-jun/opencodex@b14b741dc2](https://github.com/lidge-jun/opencodex/commit/b14b741dc2ac22334565cba404c8eec4c2c28277)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/b14b741dc2ac22334565cba404c8eec4c2c28277/src/service.ts#L1994-L2016)
- [lidge-jun/opencodex@83a21cc71f](https://github.com/lidge-jun/opencodex/commit/83a21cc71fd850c9dbea7bed67eaad717b445282)
- [lidge-jun/opencodex: src/service-manager-probe.ts](https://github.com/lidge-jun/opencodex/blob/83a21cc71fd850c9dbea7bed67eaad717b445282/src/service-manager-probe.ts#L65-L75)
