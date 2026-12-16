# rule-provider

`rule-providers` defines rule providers for [`RULE-SET`](../rules/index.md#rule-set) to reference. For the provider content, see [Rule Provider Content](content.md).

```{.yaml linenums="1"}
rule-providers:
  google:
    type: http
    path: ./rule1.yaml
    url: "https://raw.githubusercontent.com/../Google.yaml"
    interval: 600
    proxy: DIRECT
    behavior: classical
    format: yaml
    size-limit: 0
    header:
      User-Agent:
      - "concord"
      Authorization:
      - 'token 1231231'
    payload:
      - 'DOMAIN-SUFFIX,google.com'
```

## name

Required, such as `google`. It must not be duplicated; `RULE-SET` references the provider by this name.

## type

Required. The provider type: `http` / `file` / `inline`.

## url

Required for the `http` type; the provider content is downloaded from this URL.

## path

The file path. It must be inside the home directory (configured by the `-d` startup flag); paths pointing outside the home directory or passing through a symbolic link are rejected.

Required for the `file` type; the content is read from this file and reloaded automatically when the file changes.

Optional for the `http` type; the downloaded content is cached at this path. When omitted, it is cached in `rules/` under the home directory, named by the MD5 of the URL.

The `inline` type does not read this field.

## interval

The update interval for the `http` type, in seconds. `0` or omitted means no interval-based updates.

## proxy

`http` type only. Downloads/updates through the specified proxy; give a node, a proxy group, or `DIRECT`.

## behavior

The behavior: `domain` / `ipcidr` / `classical`, corresponding to different content syntaxes. Set it according to the actual content.

It can also be omitted and inferred from the content; see [Rule Provider Content](content.md).

## format

The format: `yaml` / `text` / `mrs` / `domain-set`. It can also be omitted and inferred from the content; see [Rule Provider Content](content.md).

The `inline` type does not read this field; entries are read by `behavior` only, and when `behavior` is omitted it is inferred from the entries.

`mrs` is a binary format, and its `behavior` only supports `domain` / `ipcidr`. `domain-set` is a line-by-line domain list, and its `behavior` only supports `domain` (or omitted); lines starting with `.` also cover the domain itself. See [Rule Provider Content](content.md#domain-set).

## size-limit

`http` type only. The size limit for the downloaded file, in bytes.

A positive value is the limit; `0`, a negative value, or omitted means 64 MiB. An update exceeding the limit fails, and the previously loaded content is kept.

## header

`http` type only. Custom HTTP request headers; each header name maps to a list of strings, or a single string may be given.

## payload

The provider content list. For the `inline` type it is the provider itself; for the `file` / `http` types it is the content used until the first successful load.

Entries are read by `behavior`, not by `format`; when `behavior` is omitted it is inferred from the entries. For the syntax, see [Rule Provider Content](content.md).
