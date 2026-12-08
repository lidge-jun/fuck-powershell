---
id: mechanism-browser-env-run-by-consumer
type: Mechanism
label: "BROWSER is run by the program that reads it"
---

## Definition

The program that reads BROWSER decides how to run it, usually with the URL as one argument and no escaping. On Windows a .cmd or .bat value then runs through cmd.exe, which splits the URL at &; the user who set the variable cannot add escaping.
