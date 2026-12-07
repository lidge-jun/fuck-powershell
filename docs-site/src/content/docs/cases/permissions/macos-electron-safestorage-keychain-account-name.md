---
title: "A wrong Keychain account name can make an Electron safeStorage migration miss its key"
description: "OBSERVED: an Electron 44 upgrade could not unlock saved environments. Keychain metadata showed service t3code Safe Storage with account t3code Key, while the migration searched for account t3code and recorded…"
fp: {"id":"macos-electron-safestorage-keychain-account-name","category":"permissions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#614"],"failure":"misleading-error","context":["interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"}],"invokes":[],"failsAs":[{"id":"error-keychain-item-not-found","label":"keychain item not found"}],"mechanisms":[{"id":"mechanism-safestorage-keychain-account","label":"safestorage keychain account"}],"fixes":[{"id":"workaround-match-keychain-account","label":"match keychain account"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/614","label":"goat-si/goat#614"}],"summary":"OBSERVED: an Electron 44 upgrade could not unlock saved environments. Keychain metadata showed service t3code Safe Storage with account t3code Key, while the migration searched for account t3code and recorded…","fixAnchor":"workaround","src":"cases/macos/permissions/macos-electron-safestorage-keychain-account-name.md","related":[]}
---

## Symptom

OBSERVED: an Electron 44 upgrade could not unlock saved environments. Keychain metadata showed service `t3code Safe Storage` with account `t3code Key`, while the migration searched for account `t3code` and recorded `no-legacy-key`.

## Repro

With a disposable profile and throwaway Keychain names, create encrypted data in the old app and upgrade to the affected build. The reported isolated upgrade displayed an unlock error and logged a locked protection error; not rerun here.

## Cause

The Keychain lookup requires both service and account to match. The migration used `<name>` rather than Electron 44's observed `<name> Key`, missed the old key and the upgraded app generated a new one.

## Workaround

Match the actual service and account and include all relevant legacy names. The reporter verified that the corrected migration copied a key with the same fingerprint, retained the old item, and recovered an already affected profile. Avoid logging secret values.

## Sources

- [goat-si/goat#614](https://github.com/goat-si/goat/issues/614)
