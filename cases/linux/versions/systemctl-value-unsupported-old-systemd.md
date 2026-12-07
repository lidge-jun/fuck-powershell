---
id: systemctl-value-unsupported-old-systemd
title: "Older systemctl rejects the show --value option"
category: versions
os: [linux]
applies:
  init: [systemd]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux CentOS 7.6 systemd 219 · lidge-jun/opencodex#2866"
refs:
  - https://github.com/lidge-jun/opencodex/issues/2866
  - https://github.com/lidge-jun/opencodex/pull/2867
ontology:
  affects: [env-linux]
  invokes: [command-systemctl]
  manifests_as: [error-unknown-arguments]
  caused_by: [mechanism-systemctl-value-version]
---

# Older systemctl rejects the show --value option

## Symptom

OBSERVED: on CentOS 7.6, a service installer failed on its `systemctl --value` probe. The associated fix identifies systemd 219 as lacking that switch. The issue does not include the exact error output.

## Repro

Not rerun here; on the affected version compare:

```sh
systemctl show -p LoadState --value example.service
systemctl show -p LoadState example.service
```

The first form uses the unsupported option; the second selects the property in key=value form. The original report ran the installer rather than this isolated example.

## Cause

The `--value` option is unavailable in systemd 219 even though property selection with `-p` is supported, according to the associated change.

## Workaround

Select the property with `-p LoadState` and parse the explicit `LoadState=` prefix. Treat empty, malformed, unrelated or failed output as unknown rather than proof that a unit is absent. The associated change implements this and reports focused tests; it does not report a rerun on the affected host.
