---
title: "LAN UDP sends can report no route to host when Local Network privacy is suspected"
description: "OBSERVED on macOS 27.0: an mDNS advertiser logged sendto: no route to host and did not advertise; a plain UDP send from the same shell also failed, while dns-sd worked."
fp: {"id":"macos-local-network-privacy-udp-denied","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 · goat-si/goat@15f6871075e50bf19fc6ff2bd8747dad7d2bb398"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-lan-no-route","label":"lan no route"}],"mechanisms":[{"id":"mechanism-local-network-privacy","label":"local network privacy"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/15f6871075e50bf19fc6ff2bd8747dad7d2bb398","label":"goat-si/goat@15f6871075"},{"url":"https://github.com/goat-si/goat/blob/15f6871075e50bf19fc6ff2bd8747dad7d2bb398/docs/backlog/P2.md#L23-L24","label":"goat-si/goat: docs/backlog/P2.md"}],"summary":"OBSERVED on macOS 27.0: an mDNS advertiser logged sendto: no route to host and did not advertise; a plain UDP send from the same shell also failed, while dns-sd worked.","fixAnchor":"workaround","src":"cases/macos/permissions/macos-local-network-privacy-udp-denied.md","related":[]}
---

## Symptom

OBSERVED on macOS 27.0: an mDNS advertiser logged `sendto: no route to host` and did not advertise; a plain UDP send from the same shell also failed, while `dns-sd` worked.

## Repro

On the affected host, send UDP from the affected process to a LAN or multicast address and compare with `dns-sd`. The source does not record an exact command or destination; this was not rerun here.

## Cause

INFERRED: the source attributes the failure to Local Network privacy and reports missing Local Network declarations. The specific grant state and the proposed identity fix were not independently verified. A routing-looking error alone does not establish a routing fault.

## Workaround

The source proposes associating the service with an app identity that declares local network use, then checking the prompt and denial on a fresh Mac. This is unverified. A peer that already knows the address was reported able to connect to the direct listener.

## Sources

- [goat-si/goat@15f6871075](https://github.com/goat-si/goat/commit/15f6871075e50bf19fc6ff2bd8747dad7d2bb398)
- [goat-si/goat: docs/backlog/P2.md](https://github.com/goat-si/goat/blob/15f6871075e50bf19fc6ff2bd8747dad7d2bb398/docs/backlog/P2.md#L23-L24)
