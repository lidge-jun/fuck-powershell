---
id: mechanism-android-testonly-install-flag
type: Mechanism
label: "testOnly apps need an installer that allows test packages"
---

## Definition

An APK with android:testOnly=true installs only through adb when the install allows test packages (adb install -t).
