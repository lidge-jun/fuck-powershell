---
title: "cmd /c start truncates your URL at the first &"
description: "Opening a URL with cmd /c start opens the browser at ...?a=1 — the rest of the query string vanished, and sometimes 'b' is not recognized as a command flashes."
fp: {"id":"cmd-start-ampersand-splits","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-cmd","label":"cmd"},{"id":"command-start","label":"start"}],"failsAs":[],"mechanisms":[{"id":"mechanism-cmd-reparse","label":"cmd reparse"}],"fixes":[{"id":"workaround-caret-escape-cmd","label":"caret escape cmd"},{"id":"workaround-runtime-opener","label":"runtime opener"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8","label":"lidge-jun/cli-jaw@0c20c014e4"}],"summary":"Opening a URL with cmd /c start opens the browser at ...?a=1 — the rest of the query string vanished, and sometimes 'b' is not recognized as a command flashes.","fixAnchor":"workaround","src":"cases/windows/args-quoting/cmd-start-ampersand-splits.md","related":[{"id":"cmd-shim-reparses-argv","category":"args-quoting","title":"argv to a .cmd shim is re-parsed by cmd.exe — untrusted text becomes commands","os":["windows"]},{"id":"browser-env-cmd-wrapper-splits-url","category":"args-quoting","title":"BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"shell-true-fallback-injects","category":"args-quoting","title":"the shell:true fallback you added to fix a spawn error turns any user text in argv into a second command","os":["windows","macos"]}]}
---

## Symptom

Opening a URL with cmd /c start opens the browser at ...?a=1 — the rest of the
query string vanished, and sometimes 'b' is not recognized as a command flashes.

## Repro

```
cmd /c start "" https://example.com/?a=1&b=2
# browser opens ...?a=1 ; cmd tries to run "b=2" as a second command
```

## Cause

cmd.exe re-parses the command line it is handed; & is its command separator.
URLs routinely contain &, so routing them through cmd /c start splits the line
into two commands at the first ampersand.

## Workaround

- Escape cmd metacharacters (& ^ | < > %) with ^ before interpolating — the
  referenced fix does this for browser-open.
- Better: avoid cmd — spawn rundll32 url.dll,FileProtocolHandler <url> or use
  the runtime's opener API.

## Sources

- [lidge-jun/cli-jaw@0c20c014e4](https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8)
