---
description: "Concord MITM modules: recognition, merge order and module-policy for the Surge, Loon, Quantumult X and Stash formats."
---

# <span class="concord-new-title">Modules</span> <span class="concord-new-badge">✦ New in Concord</span> {#index}

Concord reads four module formats directly; a module takes effect once listed in the configuration through `mitm.modules`:

| Format | File | Notes |
|---|---|---|
| [Surge](surge.md) | `.sgmodule` | Sectioned text; `#!arguments` declares arguments |
| [Loon](loon.md) | Plugin | Surge sections plus `[Rewrite]`/`[Argument]` and new-style lines |
| [Quantumult X](quantumult-x.md) | Snippet | Bare lines and sections such as `[rewrite_local]` |
| [Stash](stash.md) | `.stoverride` | YAML override |

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        key: value
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
      enabled: true
  module-policy:
    Proxy: proxy-group-name
```

The `modules` entry fields are as follows. `path` and `text` have no defaults:

- ***`name`*** module name, default empty. Unique among modules; modules with duplicate names do not take effect
- ***`path`*** module file path, relative to the `mitm/` directory under the home directory
- ***`text`*** the module's full text, an alternative to `path`. If both are given, `text` wins
- ***`arguments`*** module arguments, default empty
- ***`attachments`*** mapping from relative paths referenced by the module to files in the resource directory, default empty
- ***`enabled`*** enabled by default. When off, the module is only read to keep its files; it does not take effect and remote files are not fetched

The format is recognized by content, not by file name. A file with no line of the form `[…]` that can be read as YAML
and whose top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, or
`hosts` is Stash. Everything else is read as sectioned text, defaulting to Surge;
the presence of one of `[Rewrite]`, `[Argument]`, `[Remote Rule]`, or `[Plugin]` identifies Loon;
the presence of one of `[rewrite_local]`, `[filter_local]`, `[task_local]`,
`[rewrite_remote]`, `[filter_remote]`, or `[server_remote]`,
or a recognizable Quantumult X bare line before the first section, identifies Quantumult X;
if both kinds of markers are present, the last one to appear wins.
Sectioned text is read by section name, not gated by the recognition result:
Surge sections likewise take effect in Loon plugins, and `[MITM]` likewise takes effect in Quantumult X snippets;
the alias keys of each format page are likewise read by section, regardless of the recognition result.
Section names and the keys of `key = value` are case-insensitive.

In sectioned text, blank lines and lines starting with `#`, `;`, or `//` are ignored.
`#!name`, `#!desc`, `#!author`, `#!icon`, `#!homepage`, `#!category`,
`#!system`, and `#!arguments-desc` are display-only, taking the first non-empty value, with `\n` in values read as a newline;
`#!system` does not disable the module. `#!requirement` is a requirement expression;
if it does not hold or cannot be understood, the whole module does not take effect. Expressions can use `&&`/`AND`, `||`/`OR`,
`!`/`NOT`, parentheses, and the comparisons `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`,
`<=`, `=<`, `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), and
`MATCHES` (regex, whole-string match). The variable `SYSTEM` is `macOS`, `iOS`, `tvOS`,
or empty (other systems); `LANGUAGE` is `module-language`;
`CORE_VERSION` is judged as `6010000`;
`SYSTEM_VERSION`, `DEVICE_MODEL`, and `DEVICE_NAME` are empty strings; unknown variables cannot be understood.
A single line can also carry a requirement: `#!REQUIREMENT <expression> <line>` at the start of the line
(the expression is wrapped in double quotes if it contains spaces), or ` #!REQUIREMENT <expression>`,
` //!REQUIREMENT <expression>`, ` #!IOS-ONLY`, ` #!MACOS-ONLY`, or ` #!TVOS-ONLY` at the end of the line
(system markers can also start with `//!`);
lines whose requirement does not hold or cannot be understood do not take effect.

  For the three list keys, an end-of-line comment `#!append` places entries after the corresponding configuration list,
  `#!replace` replaces the corresponding configuration list, and no comment places them before it.
- ***`hosts`*** domains to a target or target list; targets are as in Surge's `[Host]`.

Module rules go before the configuration's own rules, in module order; module rule sets become rule providers.
Module MITM rewrite lines and script lines follow the configuration's own lines, in module order.

`module-policy` maps module policy names to configuration outbounds. Unmapped names are taken as outbounds of the same name;
module rules that find no outbound are omitted. Modules that cannot be understood do not take effect, and the configuration loads as usual.

Remote files referenced by modules (scripts, Map Local files, jq files, and the like) are fetched by the core in the background
and saved in `mitm/resources/` in files named by content. Lines whose files are not ready take effect once ready;
a failed fetch keeps the previously saved file. At most four modules fetch at the same time.
When MITM is off, nothing is fetched, and there is no scheduled refetching.
