---
title: "Character device status does not imply a terminal"
description: "The commit reports that redirected /dev/null was mistaken for a terminal and caused a paste prompt. The OS of the observed run is not recorded."
fp: {"id":"char-device-is-not-terminal","category":"streams","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos not-observed · platform not recorded in evidence","linux not-observed · platform not recorded in evidence"],"failure":"misleading-error","context":["script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-unexpected-prompt","label":"unexpected prompt"}],"mechanisms":[{"id":"mechanism-char-device-not-tty","label":"char device not tty"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/1214d285428e025339f8e9a0de0d92c211f191a7","label":"lidge-jun/opencodex@1214d28542"},{"url":"https://github.com/lidge-jun/opencodex/blob/1214d285428e025339f8e9a0de0d92c211f191a7/go/internal/cli/isatty_unix.go#L7-L14","label":"lidge-jun/opencodex: go/internal/cli/isatty_unix.go"}],"summary":"The commit reports that redirected /dev/null was mistaken for a terminal and caused a paste prompt. The OS of the observed run is not recorded.","fixAnchor":"workaround","src":"cases/cross-platform/streams/char-device-is-not-terminal.md","related":[]}
---

## Symptom

The commit reports that redirected /dev/null was mistaken for a terminal and caused a paste prompt. The OS of the observed run is not recorded.

## Repro

Not run: compare a character-device mode check on stdin redirected from /dev/null with an isatty check on that same descriptor.


```sh
python3 -c 'import os,stat; s=os.fstat(0); print("character device:", stat.S_ISCHR(s.st_mode), "terminal:", os.isatty(0))' </dev/null
```

## Cause

INFERRED: /dev/null has character-device mode but does not implement terminal attributes. Character-device classification covers more than terminals.

## Workaround

Use isatty or a terminal-attributes ioctl on the actual input descriptor before showing an interactive prompt.

## Sources

- [lidge-jun/opencodex@1214d28542](https://github.com/lidge-jun/opencodex/commit/1214d285428e025339f8e9a0de0d92c211f191a7)
- [lidge-jun/opencodex: go/internal/cli/isatty_unix.go](https://github.com/lidge-jun/opencodex/blob/1214d285428e025339f8e9a0de0d92c211f191a7/go/internal/cli/isatty_unix.go#L7-L14)
