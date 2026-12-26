---
description: "Concord MITM: module recognition, merge order, and module-policy for the Surge, Loon, Quantumult X, and Stash formats."
---

# Modules {#index}

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
```

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
```

`mitm.modules` lists the modules to load. Concord can read modules in four formats: Surge, Loon, Quantumult X, and Stash. A single module's content comes from either `path` or `text`.

## Surge {#format-surge}

```text
#!name=example
[MITM]
hostname = %APPEND% *.example.com
```

Surge modules are usually `.sgmodule` files in a sectioned text format, and parameters can be declared with `#!arguments`. See [Surge modules](surge/index.md) for details.

## Loon {#format-loon}

```text
[Rewrite]
```

Besides Surge-style sections, Loon plugins add `[Rewrite]`, `[Argument]`, and new-style rule lines. See [Loon plugins](loon/index.md) for details.

## Quantumult X {#format-quantumult-x}

```text
[rewrite_local]
```

Quantumult X snippets can contain both bare lines without a section header and sections such as `[rewrite_local]`. See [Quantumult X snippets](quantumult-x/index.md) for details.

## Stash {#format-stash}

```text
http:
```

Stash modules use the `.stoverride` YAML override format; see [Stash overrides](stash/index.md). The format is determined from content characteristics; see [Format recognition](recognition.md#recognition) for the exact rules.

## name {#name}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

The module name, a string, empty by default, and must be unique across all modules. If a later module duplicates an existing name, that module does not take effect.

## path {#path}

The module file path, a string with no default value, resolved relative to the `mitm/` directory under the home directory.

## text {#text}

```yaml
modules:
  - name: inline-example
    text: |
      [MITM]
      hostname = %APPEND% *.example.com
```

The full text of the module written directly in the configuration, a string with no default value. If both `text` and `path` are present, the content of `text` takes precedence.

## enabled {#enabled}

```yaml
modules:
  - name: example
    path: example.sgmodule
    enabled: false
```

Whether the module is enabled, a boolean, `true` by default. When set to `false`, the module is still read, but its content is not merged into the effective configuration, and remote files it references are not downloaded.

## arguments {#arguments}

```{.yaml linenums="1"}
mitm:
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        host: api.example.com
        on: true
```

The table of parameters passed to the module, a mapping, empty by default; keys are parameter names, and values are the values assigned to those parameters.

### Scalar values {#arguments-scalars}

All values are converted to text before being handed to the module; YAML scalars such as booleans and numbers are also converted in their textual form.

### null {#arguments-null}

When a parameter's value is `null`, an empty string is passed in.

### Parameter type {#arguments-type}

The type a parameter is ultimately interpreted as is determined by the module's own declaration; see the format pages for details.

### Declared parameters not given {#arguments-default}

Parameters that the module has declared but that are not provided here fall back to the module's declared defaults.

## attachments {#attachments}

```yaml
modules:
  - name: example
    path: example.sgmodule
    attachments:
      clean.js: clean.js
```

Maps relative paths referenced by the module to actual files in the resource directory, empty by default. Keys are the relative paths written in the module, and values are the file names of those files under `mitm/resources/` in the home directory.

### Relative path references {#attachments-references}

Relative path references such as script files, Map Local data files, jq files, and rule-set files are all resolved to actual files through this table.

### URL references {#attachments-url-references}

URL references starting with `http://` or `https://` are fetched automatically by the core; see [Remote files](merge-order.md#remote-files-ready).

## module-policy {#module-policy}

```{.yaml linenums="1"}
mitm:
  module-policy:
    Proxy: 节点组名
```

`module-policy` is under `mitm` and applies to all modules. It establishes the correspondence from module policy names to configuration outbound names, empty by default.

### Mapped names {#module-policy-mapped}

If a policy name that appears in module rules has a mapping here, the mapped outbound is used.

### Unmapped names {#module-policy-unmapped}

A name with no mapping is directly treated as an outbound with the same name; if the configuration has no such outbound either, rules referencing it are dropped.

### Built-in policies {#module-policy-builtins}

These built-in policies take effect directly and bypass the `module-policy` mapping: `DIRECT`, `REJECT`, `REJECT-DROP`, `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`.

## module-language {#module-language}

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

`module-language` is under `mitm`, applies to all modules, is a string, and is empty by default. The `LANGUAGE` variable in module requirement expressions reads the value set here; see [Requirement expressions](requirement.md#requirement) for the syntax.

- [`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`](recognition.md)
- [Comments and #! keys](meta.md)
- [`#!requirement`](requirement.md)
- [`modules`](merge-order.md)
