---
description: "Concord MITM modules: recognizing Surge, Loon, Quantumult X, and Stash formats."
---

# <span class="concord-new-field">`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`</span> <span class="concord-new-badge">✦ New in Concord</span> {#recognition}

### <span class="concord-new-field">Stash</span> {#recognition-stash}

No line of the form `[…]`, readable as YAML, and the top level holds one of these keys: `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

One of these sections appears: `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

One of these sections appears: `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, `[server_remote]`. Or a recognizable Quantumult X bare line appears before the first section.

### <span class="concord-new-field">Surge</span> {#recognition-surge}

The default for other sectioned text.

### <span class="concord-new-field">Sections across formats</span> {#recognition-cross-format}

Surge sections also take effect in Loon plugins. `[MITM]` also takes effect in Quantumult X snippets.
