---
title: "Windows OpenSSH rejects an included config with an inherited writable ACL"
description: "OBSERVED: commit 5ed2857f2f reports that GOAT's included SSH config inherited a folder ACL allowing other accounts to write and Windows OpenSSH refused it with \"Bad permissions\". The follow-up describes a Windows 11…"
fp: {"id":"openssh-config-acl-rejected","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-openssh-bad-permissions","label":"openssh bad permissions"}],"mechanisms":[{"id":"mechanism-openssh-config-inherited-acl","label":"openssh config inherited acl"}],"fixes":[{"id":"workaround-openssh-config-protected-dacl","label":"openssh config protected dacl"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/5ed2857f2f933ff17278e19c1fd792062a35539d","label":"goat-si/goat@5ed2857f2f"},{"url":"https://github.com/goat-si/goat/commit/e15c2e5495c55e077f4f204009f27161bb672ede","label":"goat-si/goat@e15c2e5495"},{"url":"https://github.com/goat-si/goat/blob/5ed2857f2f933ff17278e19c1fd792062a35539d/crates/goat2-host-service/src/ssh/host_key.rs#L437-L443","label":"goat-si/goat: crates/goat2-host-service/src/ssh/host_key.rs"},{"url":"https://github.com/goat-si/goat/blob/e15c2e5495c55e077f4f204009f27161bb672ede/docs/lanes/goat2_win_ssh_real_openssh.md#L1-L15","label":"goat-si/goat: docs/lanes/goat2_win_ssh_real_openssh.md"},{"url":"https://github.com/goat-si/goat/blob/e15c2e5495c55e077f4f204009f27161bb672ede/crates/goat2-host-service/src/ssh/connect_tests.rs#L778-L786","label":"goat-si/goat: crates/goat2-host-service/src/ssh/connect_tests.rs"}],"summary":"OBSERVED: commit 5ed2857f2f reports that GOAT's included SSH config inherited a folder ACL allowing other accounts to write and Windows OpenSSH refused it with \"Bad permissions\". The follow-up describes a Windows 11…","fixAnchor":"workaround","src":"cases/windows/env-paths/openssh-config-acl-rejected.md","related":[]}
---

## Symptom

OBSERVED: commit 5ed2857f2f reports that GOAT's included SSH config inherited a folder ACL allowing other accounts to write and Windows OpenSSH refused it with "Bad permissions". The follow-up describes a Windows 11 machine running OpenSSH for Windows 9.5p2 (file version 9.5.5.1). The later test describes the error as an expectation; it does not capture that error itself.

## Repro

In a disposable directory on Windows with native OpenSSH, create a parent SSH config that includes a second config. Arrange for the included file to inherit a write grant to a separate untrusted test account, then inspect its ACL with `icacls` and run `ssh -G -F <parent-config> example.invalid`. Compare after removing that account's write access while retaining access for the owner. Use a disposable test account and files, not your real SSH config. The precise accepted principals and result depend on the OpenSSH build. This sketch has not been run here.

For example, the parent config can contain `Include C:/path/to/disposable/child.conf` and the child can contain `Host example.invalid` followed by `HostName example.invalid`. `ssh -G` evaluates configuration without connecting.

## Cause

An ordinary file can inherit write permissions from its parent directory. In the reported case, Windows OpenSSH checked the included config's Windows security descriptor and refused permissions that let other accounts change it. A valid config path and contents do not fix that ACL. INFERRED: a foreign-writable config also lets another account change connection settings.

## Workaround

For application-managed SSH files, create an appropriate protected DACL and verify it before invoking SSH; reject files whose contents may have been changed by an untrusted account. Keep the owner and any principals required by the deployment able to access the file. Preserve user-owned config permissions unless its owner explicitly chooses to change them. When changing ACLs, avoid removing inherited entries before ensuring access remains, as described in `icacls-inheritance-r-empty-dacl`.

## Verification note

The commit reports the failure, but this standalone reproduction has not been independently run on Windows in this drafting lane.

## Sources

- [goat-si/goat@5ed2857f2f](https://github.com/goat-si/goat/commit/5ed2857f2f933ff17278e19c1fd792062a35539d)
- [goat-si/goat@e15c2e5495](https://github.com/goat-si/goat/commit/e15c2e5495c55e077f4f204009f27161bb672ede)
- [goat-si/goat: crates/goat2-host-service/src/ssh/host_key.rs](https://github.com/goat-si/goat/blob/5ed2857f2f933ff17278e19c1fd792062a35539d/crates/goat2-host-service/src/ssh/host_key.rs#L437-L443)
- [goat-si/goat: docs/lanes/goat2_win_ssh_real_openssh.md](https://github.com/goat-si/goat/blob/e15c2e5495c55e077f4f204009f27161bb672ede/docs/lanes/goat2_win_ssh_real_openssh.md#L1-L15)
- [goat-si/goat: crates/goat2-host-service/src/ssh/connect_tests.rs](https://github.com/goat-si/goat/blob/e15c2e5495c55e077f4f204009f27161bb672ede/crates/goat2-host-service/src/ssh/connect_tests.rs#L778-L786)
