---
description: "Concord MITM: module merge order and remote files."
---

# `modules` {#merge-order}

When multiple modules are merged, the order among them matches their order in `mitm.modules`.

Rules produced by all modules come before the configuration's own rules.

Rule sets referenced by modules are registered as rule providers (rule-providers) for use by the merged rules.

Lines in a module's `hostname` with `%INSERT%` are inserted after the configuration's own `hostname` and before other modules' appended lines.

Lines with `%APPEND%` and lines without a marker are all placed after the configuration `hostname` and all `%INSERT%` lines.

`hostname-disabled`, `client-source-address`, and the verification-exempt host list are appended after the corresponding lists in the configuration.

Rewrite lines, Map Local, and script lines are all appended after the configuration's own lines of the same kind, in module order.

Entries for the same domain in `nameserver-policy` and `hosts` override existing entries in the configuration; among modules, later ones override earlier ones.

DNS lists such as `nameserver` are inserted before the configuration list, appended after it, or replace it entirely according to the module's marker; see each format page for the exact syntax.

If any module enables `h2`, the merged configuration enables `h2`.

Scripts, Map Local data files, and jq files referenced by modules can point to attachments or use remote URLs; the core downloads them and saves them to the resource directory.

## Once ready {#remote-files-ready}

A line referencing a remote file only takes effect after the file has been downloaded and written to the resource directory; if the download fails, a previously saved file with the same name is kept.

## When MITM is off {#remote-files-mitm-off}

When `mitm.enable` is `false`, remote files referenced by modules are not fetched.
