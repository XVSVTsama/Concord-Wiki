---
description: "Concord MITM modules: recognition, merge order and module-policy for the Surge, Loon, Quantumult X and Stash formats."
---

# <span class="concord-new-title">Modules</span> <span class="concord-new-badge">✦ New in Concord</span> {#index}

Concord reads four module formats directly. A module takes effect once listed
in the configuration's `mitm.modules`; it does not need converting to
Concord's configuration syntax first.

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

Each `modules` entry is one module, with these fields:

| Name | Type/values | Default | Notes |
|---|---|---|---|
| `name` | string | empty | Module name, unique among modules |
| `path` | string | none | Module file path, relative to the `mitm/` directory under the home directory |
| `text` | string | none | The module's full text, an alternative to `path` |
| `arguments` | mapping | empty | Argument values handed to the module |
| `attachments` | mapping | empty | Mapping from relative paths the module references to files in the resource directory |
| `enabled` | boolean | `true` | When off, the module does not take effect |

## <span class="concord-new-field">name</span> {#name}

The module name, default empty. Unique among modules: with duplicate names
the first one is kept and later duplicates do not take effect.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
```

## <span class="concord-new-field">path</span> {#path}

The module file path, relative to the `mitm/` directory under the home
directory. No default.

If the file cannot be read, the module does not take effect and the
configuration loads as usual.

## <span class="concord-new-field">text</span> {#text}

The module's full text, written directly in the configuration. No default.

An alternative to `path`; if both are given, `text` wins and the `path` file
is not read. If neither is given, the module does not take effect.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

## <span class="concord-new-field">arguments</span> {#arguments}

Module arguments, default empty. Keys are argument names, values are the
values given to them.

Values are read as text: YAML scalars such as booleans and numbers are first
converted to text, and `null` reads as the empty string. An argument's type
comes from the module's own declaration; see each format page. Names the
module does not declare are not filled into any line; a declared argument
not given here takes its declared default.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

## <span class="concord-new-field">attachments</span> {#attachments}

Mapping from relative paths the module references to files in the resource
directory, default empty. Keys are the relative paths as written in the
module; values are file names in `mitm/resources/` under the home directory.

When a script, Map Local file, jq file, rule set, or the like references a
relative path, this mapping finds the actual file. A line referencing a
relative path with no mapping does not take effect. References written as
`http://`/`https://` URLs do not use the mapping; see "Remote files" below.

## <span class="concord-new-field">enabled</span> {#enabled}

Whether the module is enabled; on by default (`true`).

When off (`false`), the module is only read to keep its files: it does not
take effect, and remote files it references are not fetched.

## <span class="concord-new-field">module-policy</span> {#module-policy}

Mapping from module policy names to configuration outbound names, default
empty.

A policy name in a module rule is looked up here first; the mapped name is
an outbound in the configuration. Unmapped names are taken as outbounds of
the same name; module rules that find no outbound are omitted, and the rest
apply as usual. Built-in policies such as `DIRECT` and `REJECT` are not
mapped.

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: proxy-group-name
```

## <span class="concord-new-field">module-language</span> {#module-language}

The language module requirement checks read, default empty. It only affects
the `LANGUAGE` variable of requirement expressions; see "Requirement
expressions" below.

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## Format recognition {#recognition}

The format is recognized by content, not by file name:

| Recognized as | Condition |
|---|---|
| Stash | No line of the form `[…]`, readable as YAML, and the top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, or `hosts` |
| Loon | One of `[Rewrite]`, `[Argument]`, `[Remote Rule]`, or `[Plugin]` is present |
| Quantumult X | One of `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, or `[server_remote]` is present, or a recognizable Quantumult X bare line appears before the first section |
| Surge | The default for other sectioned text |

If both Loon and Quantumult X markers are present, the last one to appear
wins.

Recognition only names the format; it does not gate reading: sectioned text
is read by section name. Surge sections likewise take effect in Loon
plugins, and `[MITM]` likewise takes effect in Quantumult X snippets; the
alias keys of each format page are likewise read by section, regardless of
the recognition result. Section names and the keys of `key = value` are
case-insensitive. Bare lines outside sections are read only before the first
section.

## Comments and display keys {#meta}

In sectioned text, blank lines are ignored. Lines starting with `#`, `;`, or
`//` are comments and are ignored; lines starting with `#!` are
declarations, as in the table below and on each format page.

| Key | Notes |
|---|---|
| `#!name` | Module name, display only |
| `#!desc` | Description, display only |
| `#!author` | Author, display only |
| `#!icon` | Icon, display only |
| `#!homepage` | Homepage, display only |
| `#!category` | Category, display only |
| `#!system` | Target systems, display only; does not disable the module |
| `#!arguments-desc` | Argument description, display only |
| `#!tag` | Loon's category; used as the category when `#!category` is not given, display only |

Display keys take the first non-empty value, with `\n` in values read as a
newline. Unlisted `#!` keys are ignored.

## Requirement expressions {#requirement}

`#!requirement` is a requirement expression. If it does not hold or cannot
be understood, the whole module does not take effect; `#!system` takes no
part in the check.

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

Expressions can use:

| Kind | Forms |
|---|---|
| Logic | `&&`/`AND`, `\|\|`/`OR`, `!`/`NOT`, parentheses |
| Comparison | `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`, `<=`, `=<` |
| Strings | `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), `MATCHES` (regex, whole-string match) |

Variable values are as follows. An unknown variable makes the expression
unreadable.

| Variable | Value |
|---|---|
| `SYSTEM` | `macOS`, `iOS`, `tvOS`, or empty on other systems |
| `LANGUAGE` | The value of `module-language` |
| `CORE_VERSION` | Judged as `6010000` |
| `SYSTEM_VERSION`, `DEVICE_MODEL`, `DEVICE_NAME` | Empty string |

### Line requirements {#line-requirement}

A single line can also carry a requirement, deciding only whether that line
takes effect:

| Form | Notes |
|---|---|
| `#!REQUIREMENT <expression> <line>` | Start-of-line form; wrap the expression in double quotes if it contains spaces |
| `<line> #!REQUIREMENT <expression>` | End-of-line form; ` //!REQUIREMENT <expression>` also works |
| `<line> #!IOS-ONLY` | iOS only; `#!MACOS-ONLY` and `#!TVOS-ONLY` likewise, and system markers can also start with `//!` |

Lines whose requirement does not hold or cannot be understood do not take
effect; other lines apply as usual.

## Merge order {#merge-order}

Where module content lands relative to the configuration's own is as
follows. Among modules, `modules` order always applies.

| Content | Position |
|---|---|
| Module rules | Before the configuration's own rules; module rule sets become rule providers |
| `%INSERT%` lines of `hostname` | After the configuration `hostname`, before other modules' appended lines |
| `%APPEND%` and unmarked lines of `hostname` | After the configuration `hostname` and all `%INSERT%` lines |
| `hostname-disabled`, `client-source-address`, verification-exempt hosts | After the corresponding configuration lists |
| Rewrite lines, Map Local, script lines | After the configuration's own lines |
| DNS lists (`nameserver` and the like) | Before, after, or replacing the configuration list, per the marker on the module line; see each format page |
| `nameserver-policy` and `hosts` entries | Override configuration entries for the same domain; among modules, later ones override earlier ones |

If any module turns on `h2`, the merged `h2` is on.

Modules that cannot be understood do not take effect, and the configuration
loads as usual. Lines in a module that cannot be understood or are not read
affect only that line, not the module's other lines.

## Remote files {#remote-files}

Remote files referenced by modules (scripts, Map Local files, jq files, and
the like) are fetched by the core in the background and saved in
`mitm/resources/` in files named by content.

- Lines whose files are not ready take effect once ready;
- a failed fetch keeps the previously saved file;
- at most four modules fetch at the same time;
- when MITM is off, nothing is fetched, and there is no scheduled
  refetching.
