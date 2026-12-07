---
title: "Git for Windows text filters can hide CR bytes from a local check"
description: "OBSERVED: the hook comment reports a CRLF message passed locally and failed the equivalent check on Linux CI, attributing this to Git for Windows sed and grep. The comment says measured 2026-11-13, later than the…"
fp: {"id":"git-bash-text-mode-hides-crlf","category":"encoding","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-msys-textmode-crlf","label":"msys textmode crlf"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/b75fd22ff6ebb7c46771796bd1f14fab4c178299","label":"LilMGenius/show-me-the-env@b75fd22ff6"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/b75fd22ff6ebb7c46771796bd1f14fab4c178299/.github/commit-msg#L30-L40","label":"LilMGenius/show-me-the-env: .github/commit-msg"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/55994583fa891d38ff8e8d803f2cab4fcf7ba1ba","label":"LilMGenius/show-me-the-env@55994583fa"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/55994583fa891d38ff8e8d803f2cab4fcf7ba1ba/hooks/commit-msg#L34-L44","label":"LilMGenius/show-me-the-env: hooks/commit-msg"}],"summary":"OBSERVED: the hook comment reports a CRLF message passed locally and failed the equivalent check on Linux CI, attributing this to Git for Windows sed and grep. The comment says measured 2026-11-13, later than the…","fixAnchor":"workaround","src":"cases/windows/encoding/git-bash-text-mode-hides-crlf.md","related":[]}
---

## Symptom

OBSERVED: the hook comment reports a CRLF message passed locally and failed the equivalent check on Linux CI, attributing this to Git for Windows sed and grep. The comment says measured 2026-11-13, later than the October commit containing it; that date is inconsistent and needs investigation.

## Repro

On Git Bash, work in a new temporary folder: `d=$(mktemp -d); printf 'feat(x): demo\r\n' > "$d/msg"`, then compare `od -An -c "$d/msg"` against `sed -n '1p' "$d/msg" | od -An -c`, and finish with `rm -r "$d"`. Compare a CR-sensitive check on the original with the output of the filter. Exact behavior depends on the installed tools and modes; this sketch has not been independently verified on Windows.

## Cause

The source attributes the discrepancy to text processing dropping CR before the downstream validation. INFERRED: the filter boundary and mode should be established on the target Git version before treating every sed or grep invocation as affected.

## Workaround

Check the original bytes through a binary-safe reader, such as `od -An -c msg`, before applying text filters. Scope the input to the actual message if comments or a scissors section must be excluded.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [LilMGenius/show-me-the-env@b75fd22ff6](https://github.com/LilMGenius/show-me-the-env/commit/b75fd22ff6ebb7c46771796bd1f14fab4c178299)
- [LilMGenius/show-me-the-env: .github/commit-msg](https://github.com/LilMGenius/show-me-the-env/blob/b75fd22ff6ebb7c46771796bd1f14fab4c178299/.github/commit-msg#L30-L40)
- [LilMGenius/show-me-the-env@55994583fa](https://github.com/LilMGenius/show-me-the-env/commit/55994583fa891d38ff8e8d803f2cab4fcf7ba1ba)
- [LilMGenius/show-me-the-env: hooks/commit-msg](https://github.com/LilMGenius/show-me-the-env/blob/55994583fa891d38ff8e8d803f2cab4fcf7ba1ba/hooks/commit-msg#L34-L44)
