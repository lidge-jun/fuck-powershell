---
title: "Debian can provide AT-SPI without the gdbus command"
description: "OBSERVED on Debian 13: an accessibility helper reported that AT-SPI did not answer and suggested installing at-spi2-core, although AT-SPI was installed and answering. The helper could not start gdbus, which it used for…"
fp: {"id":"debian-gdbus-separate-from-atspi","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux debian 13 · goat-si/goat#2247"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-debian-gdbus-separate-package","label":"debian gdbus separate package"}],"fixes":[{"id":"workaround-install-gdbus","label":"install gdbus"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/2247","label":"goat-si/goat#2247"}],"summary":"OBSERVED on Debian 13: an accessibility helper reported that AT-SPI did not answer and suggested installing at-spi2-core, although AT-SPI was installed and answering. The helper could not start gdbus, which it used for…","fixAnchor":"workaround","src":"cases/linux/env-paths/debian-gdbus-separate-from-atspi.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

OBSERVED on Debian 13: an accessibility helper reported that AT-SPI did not answer and suggested installing at-spi2-core, although AT-SPI was installed and answering. The helper could not start `gdbus`, which it used for its focus probe.

## Repro

Not rerun here. On a minimal Debian 13 system with `at-spi2-core` installed but `libglib2.0-bin` absent, check `command -v gdbus` and run an accessibility helper that shells out to gdbus. The reported smoke test failed readiness while a separate AT-SPI client listed the app.

## Cause

The AT-SPI service and the `gdbus` command are separately packaged. An application that invokes the command needs both; conflating an executable spawn failure with a bus failure gives a misleading diagnosis.

## Workaround

Install `libglib2.0-bin` on Debian and report a missing executable separately from a failed bus call. In the report, installing that package alone changed the smoke test from failure to passing readiness and interaction checks.

## Sources

- [goat-si/goat#2247](https://github.com/goat-si/goat/issues/2247)
