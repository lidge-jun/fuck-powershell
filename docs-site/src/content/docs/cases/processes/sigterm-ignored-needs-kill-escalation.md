---
title: "A child can remain after SIGTERM and stall cleanup"
description: "OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID…"
fp: {"id":"sigterm-ignored-needs-kill-escalation","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu version-unrecorded · lidge-jun/opencodex@618809da1d00ee9c80f7473b83db29cc1729cc55"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-sigterm-can-be-ignored","label":"sigterm can be ignored"}],"fixes":[{"id":"workaround-escalate-signal","label":"escalate signal"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/618809da1d00ee9c80f7473b83db29cc1729cc55","label":"lidge-jun/opencodex@618809da1d"},{"url":"https://github.com/lidge-jun/opencodex/blob/618809da1d00ee9c80f7473b83db29cc1729cc55/devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md#L110-L119","label":"lidge-jun/opencodex: devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md"},{"url":"https://github.com/goat-si/goat/commit/bcef18ee742ffc49ec6d3cdda61ff856408f6c3a","label":"goat-si/goat@bcef18ee74"},{"url":"https://github.com/goat-si/goat/commit/5e11361a1699ea007bca0fc2aa337819c47abba2","label":"goat-si/goat@5e11361a16"},{"url":"https://github.com/lidge-jun/opencodex/commit/d9849942a58895da9571bcf89e3eaf6d79a6431c","label":"lidge-jun/opencodex@d9849942a5"}],"summary":"OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID…","fixAnchor":"workaround","src":"cases/linux/processes/sigterm-ignored-needs-kill-escalation.md","related":[]}
---

## Symptom

OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID was reported.

## Repro

Start a child that installs a SIGTERM handler which does not exit, wait for the handler to be installed, then send SIGTERM and observe that it continues; send SIGKILL and wait for exit. This demonstration was not run here.

## Cause

INFERRED: SIGTERM can be caught or ignored, so successfully sending it does not establish termination. The recorded survivor has no proven signal disposition.

## Workaround

A general mitigation, not demonstrated by the cited fix: keep ownership until exit is observed; send SIGTERM, wait a bounded grace period, then send SIGKILL to a still-owned child and reap it. Guard against PID reuse and do not assume killing one PID kills descendants.

## Sources

- [lidge-jun/opencodex@618809da1d](https://github.com/lidge-jun/opencodex/commit/618809da1d00ee9c80f7473b83db29cc1729cc55)
- [lidge-jun/opencodex: devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md](https://github.com/lidge-jun/opencodex/blob/618809da1d00ee9c80f7473b83db29cc1729cc55/devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md#L110-L119)
- [goat-si/goat@bcef18ee74](https://github.com/goat-si/goat/commit/bcef18ee742ffc49ec6d3cdda61ff856408f6c3a)
- [goat-si/goat@5e11361a16](https://github.com/goat-si/goat/commit/5e11361a1699ea007bca0fc2aa337819c47abba2)
- [lidge-jun/opencodex@d9849942a5](https://github.com/lidge-jun/opencodex/commit/d9849942a58895da9571bcf89e3eaf6d79a6431c)
