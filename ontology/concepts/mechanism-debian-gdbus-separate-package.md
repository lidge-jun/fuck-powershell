---
id: mechanism-debian-gdbus-separate-package
type: Mechanism
label: "debian gdbus separate package"
---

## Definition

Debian packages the gdbus executable separately from the AT-SPI service, so the service can work while a helper that invokes gdbus cannot start.
