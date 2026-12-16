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

### <span class="concord-new-field">Surge</span> {#format-surge}

`.sgmodule`, sectioned text, `#!arguments` declares arguments. [Surge modules](surge/index.md)

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

### <span class="concord-new-field">Loon</span> {#format-loon}

Plugin: Surge sections plus `[Rewrite]`, `[Argument]` and new-style lines. [Loon plugins](loon/index.md)

```text
[Rewrite]
```

### <span class="concord-new-field">Quantumult X</span> {#format-quantumult-x}

Snippet: bare lines and sections such as `[rewrite_local]`. [Quantumult X snippets](quantumult-x/index.md)

```text
[rewrite_local]
```

### <span class="concord-new-field">Stash</span> {#format-stash}

`.stoverride`, YAML override. [Stash overrides](stash/index.md)

```text
http:
```

The format is recognized from the content; see
[Format recognition](#recognition).

## <span class="concord-new-field">name</span> {#name}

The module name, a string, empty by default, unique among modules.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">path</span> {#path}

The module file path, a string with no default, relative to the `mitm/`
directory under the home directory.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

## <span class="concord-new-field">text</span> {#text}

The module's full text, a string with no default, written directly in the
configuration; see the example at the top of this page.

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

An alternative to `path`; if both are given, `text` takes precedence.

## <span class="concord-new-field">enabled</span> {#enabled}

Whether the module is enabled, a boolean, on by default (`true`).

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

When off (`false`), the module's content is not merged in, and remote
files it references are not fetched.

## <span class="concord-new-field">arguments</span> {#arguments}

Parameter values passed to the module, a mapping, empty by default. Keys are parameter names and values are the values given to those parameters.

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

### <span class="concord-new-field">Scalar values</span> {#arguments-scalars}

Values serve as parameter values in text form. YAML scalars such as booleans and numbers count in their text form.

### <span class="concord-new-field">null</span> {#arguments-null}

A `null` parameter value is empty.

### <span class="concord-new-field">Parameter type</span> {#arguments-type}

A parameter's type is decided by the module's own declaration; see the format pages.

### <span class="concord-new-field">Declared parameters not given</span> {#arguments-default}

Declared parameters not given here take the declaration's default value.

## <span class="concord-new-field">attachments</span> {#attachments}

A mapping from relative paths referenced by the module to files in the resource directory, empty by default. Keys are the relative paths written in the module, and values are file names in `mitm/resources/` under the home directory.

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

### <span class="concord-new-field">Relative path references</span> {#attachments-references}

- scripts
- Map Local files
- jq files
- rule sets

Relative path references such as the above are mapped to actual files through this mapping.

### <span class="concord-new-field">URL references</span> {#attachments-url-references}

For `http://`/`https://` URL references, see [Remote files](#remote-files).

## <span class="concord-new-field">module-policy</span> {#module-policy}

`module-policy` is written under `mitm` and applies to all modules. A mapping from module policy names to configuration outbound names, empty by default.

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: proxy-group-name
```

### <span class="concord-new-field">Mapped names</span> {#module-policy-mapped}

Policy names in module rules are mapped through this to outbound names in the configuration.

### <span class="concord-new-field">Unmapped names</span> {#module-policy-unmapped}

Unmapped names correspond to outbounds of the same name.

### <span class="concord-new-field">Built-in policies</span> {#module-policy-builtins}

- `DIRECT`
- `REJECT`

Built-in policies such as the above are not mapped.

## <span class="concord-new-field">module-language</span> {#module-language}

`module-language` sits under `mitm` and applies to all modules.
A string, empty by default. The `LANGUAGE` variable of requirement
expressions takes this value; see
[Requirement expressions](#requirement).

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">Format recognition</span> {#recognition}

Formats are recognized by content:

### <span class="concord-new-field">Stash</span> {#recognition-stash}

```text
http:
```

No line of the form `[…]`, readable as YAML, and the top level holds one of these keys:

- `http`
- `script-providers`
- `cron`
- `rules`
- `tiles`
- `dns`
- `hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

```text
[Rewrite]
```

One of these sections appears:

- `[Rewrite]`
- `[Argument]`
- `[Remote Rule]`
- `[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

```text
[rewrite_local]
```

One of these sections appears:

- `[rewrite_local]`
- `[filter_local]`
- `[task_local]`
- `[rewrite_remote]`
- `[filter_remote]`
- `[server_remote]`

Or a recognizable Quantumult X bare line appears before the first section.

### <span class="concord-new-field">Surge</span> {#recognition-surge}

```text
[MITM]
```

The default for other sectioned text.

### <span class="concord-new-field">Sections across formats</span> {#recognition-cross-format}

Surge sections also take effect in Loon plugins. `[MITM]` also takes effect in Quantumult X snippets.

## <span class="concord-new-field">Comments and `#!` keys</span> {#meta}

In sectioned text, blank lines produce no entries.

### <span class="concord-new-field">Comment lines</span> {#meta-comments}

```text
# …

; …
// …
```

Lines starting with `#`, `;`, or `//` are comments.

### <span class="concord-new-field">#! declaration lines</span> {#meta-declarations}

```text
#!name=example
```

Lines starting with `#!` are declarations; see below and the format pages.

### <span class="concord-new-field">#!name=example</span> {#meta-name}

Module name.

```text
#!name=example
```

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

Description.

```text
#!desc=example
```

### <span class="concord-new-field">#!author=example</span> {#meta-author}

Author.

```text
#!author=example
```

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

Icon.

```text
#!icon=https://example.com/icon.png
```

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

Homepage.

```text
#!homepage=https://example.com/
```

### <span class="concord-new-field">#!category=example</span> {#meta-category}

Category.

```text
#!category=example
```

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

Argument description.

```text
#!arguments-desc=example
```

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

Target systems

```text
#!system=iOS
```

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Loon's category; the category when `#!category` is not given

```text
#!tag=example
```

### <span class="concord-new-field">Key values</span> {#meta-values}

For these keys, the first non-empty value is the value. `\n` in a value is a line break.

## <span class="concord-new-field">Requirement expressions</span> {#requirement}

`#!requirement` is a requirement expression.

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">Condition holds</span> {#requirement-true}

When the condition holds, the module is kept.

### <span class="concord-new-field">Condition does not hold</span> {#requirement-false}

When the condition does not hold, the whole module is skipped.

Expression syntax:

### <span class="concord-new-field">&&</span> {#requirement-op-0}

A logic operator.

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">AND</span> {#requirement-op-1}

A logic operator.

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### <span class="concord-new-field">||</span> {#requirement-op-2}

A logic operator.

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### <span class="concord-new-field">OR</span> {#requirement-op-3}

A logic operator.

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### <span class="concord-new-field">!</span> {#requirement-op-4}

A logic operator.

```text
!(SYSTEM == 'iOS')
```

### <span class="concord-new-field">NOT</span> {#requirement-op-5}

A logic operator.

```text
NOT (SYSTEM == 'iOS')
```

### <span class="concord-new-field">()</span> {#requirement-op-6}

A logic operator.

```text
(SYSTEM == 'iOS')
```

### <span class="concord-new-field">=</span> {#requirement-op-7}

A comparison operator.

```text
SYSTEM = 'iOS'
```

### <span class="concord-new-field">==</span> {#requirement-op-8}

A comparison operator.

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">!=</span> {#requirement-op-9}

A comparison operator.

```text
SYSTEM != 'iOS'
```

### <span class="concord-new-field">&lt;&gt;</span> {#requirement-op-10}

A comparison operator.

```text
SYSTEM <> 'iOS'
```

### <span class="concord-new-field">&gt;</span> {#requirement-op-11}

A comparison operator.

```text
CORE_VERSION > 20
```

### <span class="concord-new-field">&lt;</span> {#requirement-op-12}

A comparison operator.

```text
CORE_VERSION < 20
```

### <span class="concord-new-field">&gt;=</span> {#requirement-op-13}

A comparison operator.

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">=&gt;</span> {#requirement-op-14}

A comparison operator.

```text
CORE_VERSION => 20
```

### <span class="concord-new-field">&lt;=</span> {#requirement-op-15}

A comparison operator.

```text
CORE_VERSION <= 20
```

### <span class="concord-new-field">=&lt;</span> {#requirement-op-16}

A comparison operator.

```text
CORE_VERSION =< 20
```

### <span class="concord-new-field">BEGINSWITH</span> {#requirement-op-17}

Strings: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), `MATCHES` (regex, whole-string match)

```text
LANGUAGE BEGINSWITH 'zh'
```

### <span class="concord-new-field">CONTAINS</span> {#requirement-op-18}

Strings: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), `MATCHES` (regex, whole-string match)

```text
LANGUAGE CONTAINS 'Hans'
```

### <span class="concord-new-field">ENDSWITH</span> {#requirement-op-19}

Strings: `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), `MATCHES` (regex, whole-string match)

```text
LANGUAGE ENDSWITH 'Hans'
```

### <span class="concord-new-field">LIKE</span> {#requirement-op-20}

A string operator. `*` and `?` are wildcards.

```text
LANGUAGE LIKE 'zh*'
```

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

A string operator. A regular expression, matching the whole string.

```text
LANGUAGE MATCHES 'zh.*'
```

Variable values in comparisons are as follows.

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

On these systems it is the corresponding system name:

- macOS
- iOS
- tvOS

On other systems, equality comparisons against these three system names never hold.

### <span class="concord-new-field">LANGUAGE</span> {#language}

The value of `module-language`

```text
LANGUAGE == 'zh-Hans'
```

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

Takes part in numeric comparisons; the comparison result takes part in deciding whether the module or line is kept

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

Equality comparisons against non-empty strings do not hold

```text
SYSTEM_VERSION == '17'
```

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

Equality comparisons against non-empty strings do not hold

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

Equality comparisons against non-empty strings do not hold

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">Line requirements</span> {#line-requirement}

A line requirement decides whether that line is kept: kept when the
condition holds, skipped when it does not.

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

Start-of-line form; the expression is wrapped in double quotes when it contains spaces

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

End-of-line form; ` //!REQUIREMENT SYSTEM == 'iOS'` is also a form

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

Kept on iOS only; `#!MACOS-ONLY` and `#!TVOS-ONLY` likewise, and system markers can also start with `//!`

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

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

Remote files referenced by modules include:

- scripts
- Map Local files
- jq files

### <span class="concord-new-field">Once ready</span> {#remote-files-ready}

Once a remote file is ready, the line referencing it takes effect.

### <span class="concord-new-field">When MITM is off</span> {#remote-files-mitm-off}

When MITM is off, remote files are not fetched.
