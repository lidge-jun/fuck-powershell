---
title: "A Windows proxy setting can name different servers for HTTP and HTTPS"
description: "INFERRED: A program that translates a Windows static system proxy into proxy environment variables may route HTTP requests through the HTTPS destination's proxy, or apply a proxy to a scheme that had no entry. Whether…"
fp: {"id":"proxyserver-per-scheme","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-proxyserver-scheme-collapse","label":"proxyserver scheme collapse"}],"fixes":[{"id":"workaround-preserve-proxy-scheme","label":"preserve proxy scheme"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/d035cd698d4de7b4dd744781bc385f4f738a44a9","label":"lidge-jun/opencodex@d035cd698d"},{"url":"https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/src/lib/windows-system-proxy.ts#L64-L85","label":"lidge-jun/opencodex: src/lib/windows-system-proxy.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/tests/server/proxy-env.test.ts#L317-L323","label":"lidge-jun/opencodex: tests/server/proxy-env.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/tests/server/proxy-env.test.ts#L346-L364","label":"lidge-jun/opencodex: tests/server/proxy-env.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/src/config/proxy-env.ts#L136-L153","label":"lidge-jun/opencodex: src/config/proxy-env.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/bf3196b4692e726e98db27715fd9e6fdabf97b1d/src/lib/windows-system-proxy.ts#L64-L80","label":"lidge-jun/opencodex: src/lib/windows-system-proxy.ts"}],"summary":"INFERRED: A program that translates a Windows static system proxy into proxy environment variables may route HTTP requests through the HTTPS destination's proxy, or apply a proxy to a scheme that had no entry. Whether…","fixAnchor":"workaround","src":"cases/windows/env-paths/proxyserver-per-scheme.md","related":[]}
---

## Symptom

INFERRED: A program that translates a Windows static system proxy into proxy environment variables may route HTTP requests through the HTTPS destination's proxy, or apply a proxy to a scheme that had no entry. Whether requests fail depends on the network and client.

OBSERVED in the OpenCodex commit: the old parser chose `https` before `http` and the calling code assigned that one URL to both environment variables. The new tests specify separate endpoints and expect each destination scheme to retain its own proxy. They use an injected registry reader; the commit does not record a live Windows network failure.

## Repro

With Node installed on Windows, run this standalone example with `node proxy-example.js`. It models the old selection and compares it with the expected mapping; it makes no network request and changes no settings.

```js
const value = 'http=proxy-a:8080;https=proxy-b:8443';
const entries = Object.fromEntries(value.split(';').map(s => s.split('=')));
const selected = entries.https || entries.http;
console.log('collapsed:', { HTTP_PROXY: selected, HTTPS_PROXY: selected });
console.log('scoped:', { HTTP_PROXY: entries.http, HTTPS_PROXY: entries.https });
```

The collapsed mapping uses `proxy-b:8443` for both; the scoped mapping retains `proxy-a:8080` for HTTP. To inspect an existing user's Windows value without changing it, run `reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyServer` in PowerShell. The value may be absent or use a different form; an enabled static proxy is needed for this translation to apply.

## Cause

The source describes `ProxyServer` as either one bare endpoint or a semicolon-separated list of destination-scheme assignments. Reducing that list to a single endpoint throws away the scheme association before populating HTTP_PROXY and HTTPS_PROXY. The endpoint URL's own `http://` protocol describes how to contact the proxy, not the destination scheme represented by the registry key.

## Workaround

Parse the assignments separately and set each corresponding variable only when its entry exists; a bare endpoint applies to both. Normalize and validate endpoints, preserve explicit proxy environment settings according to the application's precedence policy, and handle SOCKS-only settings separately. PAC/WPAD, bypass lists, and live changes require separate handling; this static mapping does not reproduce them. Consumers must support the chosen environment variables.

## Verification note

Historical: the cited test exercises an injected value and expected mapping, not a documented live Windows proxy or network run. The standalone example illustrates the data loss; it has not been verified on a Windows host for this draft.

## Sources

- [lidge-jun/opencodex@d035cd698d](https://github.com/lidge-jun/opencodex/commit/d035cd698d4de7b4dd744781bc385f4f738a44a9)
- [lidge-jun/opencodex: src/lib/windows-system-proxy.ts](https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/src/lib/windows-system-proxy.ts#L64-L85)
- [lidge-jun/opencodex: tests/server/proxy-env.test.ts](https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/tests/server/proxy-env.test.ts#L317-L323)
- [lidge-jun/opencodex: tests/server/proxy-env.test.ts](https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/tests/server/proxy-env.test.ts#L346-L364)
- [lidge-jun/opencodex: src/config/proxy-env.ts](https://github.com/lidge-jun/opencodex/blob/d035cd698d4de7b4dd744781bc385f4f738a44a9/src/config/proxy-env.ts#L136-L153)
- [lidge-jun/opencodex: src/lib/windows-system-proxy.ts](https://github.com/lidge-jun/opencodex/blob/bf3196b4692e726e98db27715fd9e6fdabf97b1d/src/lib/windows-system-proxy.ts#L64-L80)
