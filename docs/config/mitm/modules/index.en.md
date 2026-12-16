---
description: "Concord MITM modules: recognition, merge order and module-policy for the Surge, Loon, Quantumult X and Stash formats."
---

# <span class="concord-new-title">Modules</span> <span class="concord-new-badge">✦ New in Concord</span> {#index}

`mitm.modules` lists modules. Concord reads modules in the Surge, Loon,
Quantumult X and Stash formats.

`path` example:

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

`text` example:

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

One of `path` and `text` is given.

## <span class="concord-new-title">Four formats</span> {#formats}

| File | Format | Page |
|---|---|---|
| `.sgmodule`, sectioned text, `#!arguments` declares arguments | Surge | [Surge modules](surge/index.md) |
| Plugin: Surge sections plus `[Rewrite]`, `[Argument]` and new-style lines | Loon | [Loon plugins](loon/index.md) |
| Snippet: bare lines and sections such as `[rewrite_local]` | Quantumult X | [Quantumult X snippets](quantumult-x/index.md) |
| `.stoverride`, YAML override | Stash | [Stash overrides](stash/index.md) |

The format is recognized from the content; see
[Format recognition](#recognition).

## <span class="concord-new-field">Module name (name)</span> {#name}

The module name, a string, empty by default, unique among modules.

## <span class="concord-new-field">Module file path (path)</span> {#path}

The module file path, a string with no default, relative to the `mitm/`
directory under the home directory.

## <span class="concord-new-field">Module text (text)</span> {#text}

The module's full text, a string with no default, written directly in the
configuration; see the example at the top of this page.

An alternative to `path`; if both are given, `text` takes precedence.

## <span class="concord-new-field">Whether enabled (enabled)</span> {#enabled}

Whether the module is enabled, a boolean, on by default (`true`).

When off (`false`), the module's content is not merged in, and remote
files it references are not fetched.

## <span class="concord-new-field">Module arguments (arguments)</span> {#arguments}

Argument values handed to the module, a mapping, empty by default. Keys
are argument names; values are the values given to them.

Values are argument values in text form: YAML scalars such as booleans
and numbers count in their text form, and `null` gives an empty argument
value. An argument's type comes from the module's own declaration; see each format
page. A declared argument not given here takes its declared default.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

## <span class="concord-new-field">Attachment mapping (attachments)</span> {#attachments}

Mapping from relative paths the module references to files in the resource
directory, empty by default. Keys are the relative paths as written in the
module; values are file names in `mitm/resources/` under the home
directory.

Relative-path references from scripts, Map Local files, jq files, rule
sets and the like correspond to actual files through this mapping.
`http://`/`https://` URL references are covered under
[Remote files](#remote-files).

## <span class="concord-new-field">Module policy mapping (module-policy)</span> {#module-policy}

`module-policy` sits under `mitm` and applies to all modules.
Mapping from module policy names to configuration outbound names, empty by
default.

A policy name in a module rule corresponds through this mapping to an
outbound name in the configuration; unmapped names correspond to
outbounds of the same name. Built-in policies such as `DIRECT` and
`REJECT` are not mapped.

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: proxy-group-name
```

## <span class="concord-new-field">Module language (module-language)</span> {#module-language}

`module-language` sits under `mitm` and applies to all modules.
A string, empty by default. The `LANGUAGE` variable of requirement
expressions takes this value; see
[Requirement expressions](#requirement).

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">Format recognition</span> {#recognition}

The format is recognized from the content:

| Recognized as | Condition |
|---|---|
| Stash | No line of the form `[…]`, readable as YAML, and the top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, or `hosts` |
| Loon | One of `[Rewrite]`, `[Argument]`, `[Remote Rule]`, or `[Plugin]` is present |
| Quantumult X | One of `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, or `[server_remote]` is present, or a recognizable Quantumult X bare line appears before the first section |
| Surge | The default for other sectioned text |

Surge sections likewise take effect in Loon plugins, and `[MITM]`
likewise takes effect in Quantumult X snippets.

## <span class="concord-new-field">Comments and `#!` keys</span> {#meta}

In sectioned text, blank lines produce no entries. Lines starting with
`#`, `;`, or `//` are comments; lines starting with `#!` are declarations,
as in the table below and on each format page.

| Key | Notes |
|---|---|
| `#!name`, `#!desc`, `#!author`, `#!icon`, `#!homepage`, `#!category`, `#!arguments-desc` | Module name, description, author, icon, homepage, category and argument description respectively |
| `#!system` | Target systems |
| `#!tag` | Loon's category; the category when `#!category` is not given |

For the keys in the table, the first non-empty value is the value, and
`\n` in a value is a newline.

## <span class="concord-new-field">Requirement expressions</span> {#requirement}

`#!requirement` is a requirement expression. When the condition holds,
the module is kept; when it does not hold, the whole module is skipped.

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

Expression syntax:

| Kind | Forms |
|---|---|
| Logic | `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, parentheses |
| Comparison | `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<` |
| Strings | `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), `MATCHES` (regex, whole-string match) |

Variable values in comparisons are as follows.

| Variable | Value |
|---|---|
| `SYSTEM` | The corresponding system name on macOS, iOS, or tvOS; on other systems, equality comparisons against these three system names do not hold |
| `LANGUAGE` | The value of `module-language` |
| `CORE_VERSION` | Takes part in numeric comparisons; the comparison result takes part in deciding whether the module or line is kept |
| `SYSTEM_VERSION`, `DEVICE_MODEL`, `DEVICE_NAME` | Equality comparisons against non-empty strings do not hold |

### <span class="concord-new-field">Line requirements</span> {#line-requirement}

A line requirement decides whether that line is kept: kept when the
condition holds, skipped when it does not.

| Form | Notes |
|---|---|
| `#!REQUIREMENT <expression> <line>` | Start-of-line form; the expression is wrapped in double quotes when it contains spaces |
| `<line> #!REQUIREMENT <expression>` | End-of-line form; ` //!REQUIREMENT <expression>` is also a form |
| `<line> #!IOS-ONLY` | Kept on iOS only; `#!MACOS-ONLY` and `#!TVOS-ONLY` likewise, and system markers can also start with `//!` |

## <span class="concord-new-field">Merge order</span> {#merge-order}

In the merged result, modules follow `modules` order. The final
positions of module content relative to the configuration's own content
are as follows:

- Module rules come before the configuration's own rules; module rule
  sets are rule providers in the merged result.
- `%INSERT%` lines of `hostname` come after the configuration
  `hostname`, before other modules' appended lines.
- `%APPEND%` and unmarked lines of `hostname` come after the
  configuration `hostname` and all `%INSERT%` lines.
- `hostname-disabled`, `client-source-address`, and verification-exempt
  hosts come after the corresponding configuration lists.
- Rewrite lines, Map Local, and script lines come after the
  configuration's own lines.
- `nameserver-policy` and `hosts` entries override configuration entries
  for the same domain; among modules, later ones override earlier ones.
- DNS lists (`nameserver` and the like) come before or after the
  configuration list, or replace it; see each format page.

If any module turns on `h2`, the merged `h2` is on.

## <span class="concord-new-field">Remote files</span> {#remote-files}

Once a remote file referenced by a module (scripts, Map Local files, jq
files, and the like) is ready, the line referencing it takes effect.
When MITM is off, remote files are not fetched.
