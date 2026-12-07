---
title: "icacls /inheritance:r before the grant leaves a file with no ACEs at all, so an interrupted hardening script locks every consumer out of a file that still says you own it"
description: "A hardening routine that locks down a secrets file half-runs — a timeout, a transient failure, a killed CI job — and afterwards nothing can read it:"
fp: {"id":"icacls-inheritance-r-empty-dacl","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"shell-powershell-51","label":"powershell 51"}],"invokes":[{"id":"command-icacls","label":"icacls"}],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-acl-step-order","label":"acl step order"}],"fixes":[{"id":"workaround-grant-before-restrict","label":"grant before restrict"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/36","label":"lidge-jun/fuck-powershell#36"},{"url":"https://github.com/goat-si/goat/pull/4167","label":"goat-si/goat#4167"},{"url":"https://github.com/goat-si/goat/blob/15171dec31311039e82affdb1acca11ef65e4cc3/crates/goat2-host-kit/src/staging.rs#L20-L35","label":"goat-si/goat: crates/goat2-host-kit/src/staging.rs"},{"url":"https://github.com/lidge-jun/opencodex/commit/d482086bf361c84d3107b057f9ba9cc6897f0ee3","label":"lidge-jun/opencodex@d482086bf3"}],"summary":"A hardening routine that locks down a secrets file half-runs — a timeout, a transient failure, a killed CI job — and afterwards nothing can read it:","fixAnchor":"workaround","src":"cases/windows/env-paths/icacls-inheritance-r-empty-dacl.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]}]}
---

## Symptom

A hardening routine that locks down a secrets file half-runs — a timeout, a
transient failure, a killed CI job — and afterwards nothing can read it:

```
Access is denied.
```

You own it. `dir` shows it. You cannot read it and cannot delete it, and neither
can the service that needs it. Re-running the hardening script does not help,
because it starts by stripping inheritance again on a file that already has no
ACEs. Recovery exists, but it is a DIFFERENT command than the one that broke it,
and nothing in the failure tells you that.

## Repro

The dangerous order, interrupted after the first step:

```
C:\> echo secret > secret.txt
C:\> icacls secret.txt /inheritance:r
processed file: secret.txt

C:\> type secret.txt
Access is denied.

C:\> del secret.txt
Access is denied.
```

The file now has an owner and an EMPTY DACL, which is not the same as no DACL: an
empty DACL grants nothing to anyone, while a null DACL grants everything to
everyone. Every consumer is locked out, including the service the hardening was
for.

Recovery is possible because ownership carries `WRITE_DAC` — but only through a
different invocation:

```
C:\> icacls secret.txt /grant *S-1-5-32-544:(F)
C:\> icacls secret.txt /reset
```

That is the part that makes this expensive in practice: the automation cannot
self-heal by retrying, and a human has to know that `/grant` or `/reset` is the
way back in.

POSIX `chmod 000` is a fair comparison for the data access and not for the
recovery — there the owner restores the mode with the same tool they broke it
with.

## Cause

`/inheritance:r` removes inherited ACEs IMMEDIATELY, and it does not care that
the explicit ACEs meant to replace them do not exist yet. Between that call and
the grant that follows, the file's DACL is empty — and an empty DACL is not
"default permissions", it is "deny everyone".

POSIX intuition breaks in two places here. First, ownership does not imply read
access on Windows the way it effectively does under a POSIX mode. Second, there is
no single atomic operation that says "these are the permissions now"; `icacls` is
a sequence of mutations, and every gap between them is a state a crash can leave
you in.

So the ordering is not a style preference. Restrict-then-grant has a window where
failure is unrecoverable by the same tool; grant-then-restrict does not.

## Workaround

Grant first, restrict second, and treat the sequence as one that can be
interrupted at any point:

```
icacls "%TARGET%" /grant *%SID%:(F)          rem 1. keep a way back in
icacls "%TARGET%" /inheritance:r             rem 2. now safe to strip
icacls "%TARGET%" /remove:g *S-1-5-32-545    rem 3. drop the rest
```

Name principals by SID rather than by `USERDOMAIN\USERNAME` — that is
`env-domain-principal`, and it matters here because a grant against the wrong
name is a grant that did not happen.

For a directory, the grant needs the inheritance flags — `(OI)(CI)(F)` — or
children created later inherit nothing.

Design the routine so that failure at any step leaves the target USABLE rather
than merely leaving it unhardened. Unhardened is a security finding you can fix on
the next run; locked-out is a support ticket.

Verify at the end rather than trusting exit codes: `icacls` reports per-file
success lines, and a partially applied ACL can still exit zero on the step that
did run.

---

`env-domain-principal` covers WHO to name in the grant — the token SID rather
than `USERDOMAIN\USERNAME`. This case is about WHEN: the identity can be perfectly
correct and the order still locks every consumer out.

## GOAT 2 occurrence (2026-12-07)

GOAT 2's staging code ran `/inheritance:r` and `/grant:r` in one `icacls` call with a
principal taken from the environment. When the grant failed, the inheritance could
already be gone, leaving a folder with no entry. PR #4167 (merged as `15171dec31`)
avoids the ordering question altogether: it replaces the whole descriptor (owner,
protected DACL, one entry for the token's SID) in a single `SetSecurityInfo` call and
reads it back. An atomic descriptor write is the other way out besides
grant-before-restrict when you can call the Win32 API directly. NOT RUN: the PR's PC1
check is still listed as pending in its public record.

## Sources

- [lidge-jun/fuck-powershell#36](https://github.com/lidge-jun/fuck-powershell/issues/36)
- [goat-si/goat#4167](https://github.com/goat-si/goat/pull/4167)
- [goat-si/goat: crates/goat2-host-kit/src/staging.rs](https://github.com/goat-si/goat/blob/15171dec31311039e82affdb1acca11ef65e4cc3/crates/goat2-host-kit/src/staging.rs#L20-L35)
- [lidge-jun/opencodex@d482086bf3](https://github.com/lidge-jun/opencodex/commit/d482086bf361c84d3107b057f9ba9cc6897f0ee3)
