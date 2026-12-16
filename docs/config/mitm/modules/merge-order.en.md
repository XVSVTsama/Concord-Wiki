---
description: "Concord MITM modules: merge order and remote files."
---

# <span class="concord-new-field">`modules`</span> <span class="concord-new-badge">✦ New in Concord</span> {#merge-order}

In the merged result, modules follow `modules` order.

Module rules come before the configuration's own rules.

Module rule sets are rule providers in the merged result.

`%INSERT%` lines of `hostname` come after the configuration `hostname`, before other modules' appended lines.

`%APPEND%` and unmarked lines of `hostname` come after the configuration `hostname` and all `%INSERT%` lines.

`hostname-disabled`, `client-source-address`, and verification-exempt hosts come after the corresponding configuration lists.

Rewrite lines, Map Local, and script lines come after the configuration's own lines.

`nameserver-policy` and `hosts` entries override configuration entries for the same domain; among modules, later ones override earlier ones.

DNS lists (`nameserver` and the like) come before or after the configuration list, or replace it; see each format page.

If any module turns on `h2`, the merged `h2` is on.

scripts, Map Local files, jq files

## <span class="concord-new-field">Once ready</span> {#remote-files-ready}

Once a remote file is ready, the line referencing it takes effect.

## <span class="concord-new-field">When MITM is off</span> {#remote-files-mitm-off}

When MITM is off, remote files are not fetched.
