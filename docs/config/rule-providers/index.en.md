# rule-provider

Named rule collections can be declared under `rule-providers` for [`RULE-SET`](../rules/index.md#rule-set) rules to reference; for the collection file format, see [Rule Provider Content](content.md).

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

Required, for example `google`; it must not duplicate another rule collection, and `RULE-SET` finds the collection by this name.

## type

Required. Specifies the source of the collection: `http`, `file`, or `inline`.

## url

Required for the `http` type; collection content is downloaded from this URL.

## path

The collection file path, which must be inside the home directory and must not be inside `etag-cache/`; paths pointing outside the home directory or passing through a symbolic link are rejected.

Required for the `file` type; the program reads content from this file and reloads it automatically when the file changes.

Optional for the `http` type, used as the cache path for downloaded content. When omitted, it is cached under `rules/` in the home directory, and the filename is the MD5 of the URL.

The `inline` type does not read this field.

## interval

The update interval for the `http` type, in seconds. Writing `0` or omitting it means no interval-based updates; with a positive number, a failed first load is retried continuously until it succeeds.

An update of the `http` type uses ETag conditional requests controlled by [`etag-support`](../general.md#etag-support) (on by default).

## proxy

Applies only to the `http` type; the node, proxy group, or `DIRECT` through which downloads and updates pass.

## behavior

How collection entries are interpreted: `domain`, `ipcidr`, or `classical`, each corresponding to a different content syntax; set it according to the actual content.

`behavior` can also be omitted, in which case it is inferred from the content; the rules are described in [Rule Provider Content](content.md).

## format

The file organization format: `yaml`, `text`, `mrs`, or `domain-set`; when omitted it is likewise inferred from the content, and the inference rules are described in [Rule Provider Content](content.md).

The `inline` type does not parse content according to `format`; entries are read only according to `behavior`, and when `behavior` is omitted it is inferred from the entries.

`mrs` is a binary format, and `behavior` supports only `domain` or `ipcidr`. `domain-set` is a line-by-line domain list, and `behavior` supports only `domain` (or omitted); lines starting with `.` also cover the domain itself; see [Rule Provider Content](content.md#domain-set) for details.

## size-limit

Applies only to the `http` type; the size limit for the downloaded file, in bytes.

A positive number is used as the value; `0`, a negative number, or omitted means 64 MiB. An update whose content exceeds the limit fails, and the previously loaded collection content is retained.

## header

Applies only to the `http` type, for adding custom HTTP request headers. Each header name corresponds to a list of strings; a single string can also be written directly.

## payload

The collection entry list. For `inline`, it is the collection itself; for `file` or `http`, it serves as fallback content until the first successful load.

Entries are interpreted according to `behavior`, independently of `format`; when `behavior` is omitted it is inferred from the entries. For the specific syntax, see [Rule Provider Content](content.md).
