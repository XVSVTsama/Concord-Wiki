---
description: "Concord MITM: recognition of the Surge, Loon, Quantumult X, and Stash formats."
---

# Format Recognition {#recognition}

### Stash {#recognition-stash}

The text has no section header of the form `[…]`, can be parsed as YAML, and its top level contains at least one of the keys `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`.

### Loon {#recognition-loon}

The text contains any one of the sections `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]` (section names are case-insensitive).

### Quantumult X {#recognition-quantumult-x}

The text contains one of `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, `[server_remote]`; or contains a bare line recognizable as Quantumult X before the first section appears.

### Surge {#recognition-surge}

Sectioned text that does not meet the above conditions is treated as the Surge format by default.

### Sections across formats {#recognition-cross-format}

Format recognition does not prevent common sections from taking effect: Surge-style sections are also read in Loon plugins, and the `[MITM]` section also takes effect in Quantumult X snippets.
