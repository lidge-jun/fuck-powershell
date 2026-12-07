---
title: "A detached descendant can escape a process-group cleanup"
description: "OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it."
fp: {"id":"setsid-escapes-process-group-cleanup","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@f1346a3313ed9e0d9d78c5bf7a0750766c18f40b"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-detached-descendant-group","label":"detached descendant group"}],"fixes":[{"id":"workaround-kill-process-tree","label":"kill process tree"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b","label":"LilMGenius/show-me-the-env@f1346a3313"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/test/runtime.test.mjs#L137-L167","label":"LilMGenius/show-me-the-env: test/runtime.test.mjs"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/src/runtime.mjs#L157-L190","label":"LilMGenius/show-me-the-env: src/runtime.mjs"},{"url":"https://github.com/goat-si/goat/commit/e1457e545b695673a158d2b9cd60ebe255cbe745","label":"goat-si/goat@e1457e545b"}],"summary":"OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.","fixAnchor":"workaround","src":"cases/linux/processes/setsid-escapes-process-group-cleanup.md","related":[]}
---

## Symptom

OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.

## Repro

The cited test repeatedly spawns detached descendants while a deadline fires and checks the recorded PIDs after cleanup. It was not rerun in this drafting lane.

## Cause

INFERRED: a detached child can enter a new session and process group, so signalling the original group alone does not reach it. A one-time descendant snapshot can also miss a concurrent fork.

## Workaround

Track owned descendants, discover new descendants while ending the tree, and wait for them to stop executing. The cited Linux implementation stops each member, reads its children, kills the discovered members and waits with a bounded limit; failures and permission limits can prevent complete cleanup. PID reuse also needs consideration.

## Sources

- [LilMGenius/show-me-the-env@f1346a3313](https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b)
- [LilMGenius/show-me-the-env: test/runtime.test.mjs](https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/test/runtime.test.mjs#L137-L167)
- [LilMGenius/show-me-the-env: src/runtime.mjs](https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/src/runtime.mjs#L157-L190)
- [goat-si/goat@e1457e545b](https://github.com/goat-si/goat/commit/e1457e545b695673a158d2b9cd60ebe255cbe745)
