---
title: "gdbus may annotate only the first element of a typed array"
description: "OBSERVED in a GNOME 46 session: a focus probe found only the first accessible app and declared other apps private even after password fields closed. The first app was readable; later applications returned unknown focus."
fp: {"id":"gdbus-array-type-annotation-first-element","category":"parsing","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat#1606"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-atspi-focus-unknown","label":"atspi focus unknown"}],"mechanisms":[{"id":"mechanism-gdbus-array-annotation","label":"gdbus array annotation"}],"fixes":[{"id":"workaround-parse-gvariant-array","label":"parse gvariant array"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1606","label":"goat-si/goat#1606"}],"summary":"OBSERVED in a GNOME 46 session: a focus probe found only the first accessible app and declared other apps private even after password fields closed. The first app was readable; later applications returned unknown focus.","fixAnchor":"workaround","src":"cases/linux/parsing/gdbus-array-type-annotation-first-element.md","related":[]}
---

## Symptom

OBSERVED in a GNOME 46 session: a focus probe found only the first accessible app and declared other apps private even after password fields closed. The first app was readable; later applications returned unknown focus.

## Repro

Not rerun here. The report records this `gdbus` array output:

```text
([(':1.0', objectpath '/org/a11y/atspi/accessible/root'), (':1.2', '/org/a11y/atspi/accessible/root'), (':1.3', '/org/a11y/atspi/accessible/root')],)
```

A parser requiring `objectpath` before every path extracts only the first pair.

## Cause

gdbus renders GVariant type annotations where needed for the array, not necessarily on every element. A regex treating the annotation as part of each item silently discards valid later entries.

## Workaround

Parse the GVariant representation with its type information, or allow the optional annotation in each tuple while validating the complete reply. The report says the affected probe found the previously missing ibus app after making the annotation optional; GTK4 then exposed a separate missing-interface issue.

## Sources

- [goat-si/goat#1606](https://github.com/goat-si/goat/issues/1606)
