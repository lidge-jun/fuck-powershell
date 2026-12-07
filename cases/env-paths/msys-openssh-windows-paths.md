---
id: msys-openssh-windows-paths
title: "Git for Windows OpenSSH can misinterpret Windows SSH paths"
category: env-paths
versions: "both"
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/374cbf05c825a06309b1ef189a2529ad3f68c36f
  - https://github.com/goat-si/goat/blob/374cbf05c825a06309b1ef189a2529ad3f68c36f/crates/goat2-host-service/src/ssh/host_key.rs#L24-L40
  - https://github.com/goat-si/goat/commit/6401f7b82d8788ca62e0a31ccda7787a50f8843e
  - https://github.com/goat-si/goat/blob/6401f7b82d8788ca62e0a31ccda7787a50f8843e/crates/goat2-host-service/src/ssh/host_key.rs#L47-L54
  - https://github.com/goat-si/goat/commit/56f553c221093dacb2da904856973fd0a2d23cf2
  - https://github.com/goat-si/goat/blob/56f553c221093dacb2da904856973fd0a2d23cf2/crates/goat2-host-service/src/ssh/host_key.rs#L47-L54
ontology:
  affects: [env-windows]
  manifests_as: [error-ssh-invalid-quotes]
  caused_by: [mechanism-msys-ssh-windows-config-path]
  related_to: [case:bash-on-path-may-be-wsl, case:msys-rewrites-slash-args]
---

# Git for Windows OpenSSH can misinterpret Windows SSH paths

## Symptom

OBSERVED: GOAT's source comment reports that Git for Windows' MSYS ssh, when first on PATH, refused the quoted Windows paths used for host-key pinning with "invalid quotes" and treated absolute drive-letter Include paths as relative to ~/.ssh. The comment does not contain a full failing command or client version.

## Repro

Historical sketch, not independently run: on Windows with Git for Windows and Windows OpenSSH installed, create a disposable SSH config containing an absolute Windows drive-form `Include` pointing to a file that sets a distinctive `HostName` for a test alias. Run each client's `ssh -G -F <config> <alias>` by its explicit executable path and compare the resulting hostname and debug output. Separately try the quoted Windows known-hosts path in the same form as your application passes it. No connection is needed. The source does not specify the exact quoted invocation, so the precise error is not guaranteed by this sketch.

## Cause

INFERRED: the MSYS and native clients use different path conventions when interpreting these inputs. Selecting an executable merely by the name `ssh` can select the MSYS implementation even when the caller emitted Windows-form paths. This is distinct from MSYS rewriting arguments for native children.

## Workaround

For configuration generated with Windows paths, explicitly select the installed Windows OpenSSH client and verify that it reads the intended config and known-hosts file. GOAT selects it from the OS system directory and reports an error when it is unavailable. If using another client, validate paths and quoting for that client rather than assuming the formats are interchangeable.

## Verification note

The source reports the behavior; this reproduction has not been run on Windows in this round.
