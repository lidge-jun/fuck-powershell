---
title: "Older systemctl rejects the show --value option"
description: "OBSERVED: on CentOS 7.6, a service installer failed on its systemctl --value probe. The associated fix identifies systemd 219 as lacking that switch. The issue does not include the exact error output."
fp: {"id":"systemctl-value-unsupported-old-systemd","category":"versions","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux CentOS 7.6 systemd 219 · lidge-jun/opencodex#2866"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-systemctl","label":"systemctl"}],"failsAs":[{"id":"error-unknown-arguments","label":"unknown arguments"}],"mechanisms":[{"id":"mechanism-systemctl-value-version","label":"systemctl value version"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/2866","label":"lidge-jun/opencodex#2866"},{"url":"https://github.com/lidge-jun/opencodex/pull/2867","label":"lidge-jun/opencodex#2867"}],"summary":"OBSERVED: on CentOS 7.6, a service installer failed on its systemctl --value probe. The associated fix identifies systemd 219 as lacking that switch. The issue does not include the exact error output.","fixAnchor":"workaround","src":"cases/linux/versions/systemctl-value-unsupported-old-systemd.md","related":[{"id":"prose-as-unknown-flags","category":"args-quoting","title":"when a CLI reports your prose as unknown flags, PowerShell shredded the argument - not the CLI","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex#2866](https://github.com/lidge-jun/opencodex/issues/2866)
- [lidge-jun/opencodex#2867](https://github.com/lidge-jun/opencodex/pull/2867)
