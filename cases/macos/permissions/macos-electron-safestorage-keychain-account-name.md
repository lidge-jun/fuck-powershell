---
id: macos-electron-safestorage-keychain-account-name
title: "A wrong Keychain account name can make an Electron safeStorage migration miss its key"
category: permissions
os: [macos]
failure: misleading-error
context: [interactive]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#614"
refs:
  - https://github.com/goat-si/goat/issues/614
ontology:
  affects: [env-macos, runtime-electron]
  manifests_as: [error-keychain-item-not-found]
  caused_by: [mechanism-safestorage-keychain-account]
  mitigated_by: [workaround-match-keychain-account]
---

# A wrong Keychain account name can make an Electron safeStorage migration miss its key

## Symptom

OBSERVED: an Electron 44 upgrade could not unlock saved environments. Keychain metadata showed service `t3code Safe Storage` with account `t3code Key`, while the migration searched for account `t3code` and recorded `no-legacy-key`.

## Repro

With a disposable profile and throwaway Keychain names, create encrypted data in the old app and upgrade to the affected build. The reported isolated upgrade displayed an unlock error and logged a locked protection error; not rerun here.

## Cause

The Keychain lookup requires both service and account to match. The migration used `<name>` rather than Electron 44's observed `<name> Key`, missed the old key and the upgraded app generated a new one.

## Workaround

Match the actual service and account and include all relevant legacy names. The reporter verified that the corrected migration copied a key with the same fingerprint, retained the old item, and recovered an already affected profile. Avoid logging secret values.
