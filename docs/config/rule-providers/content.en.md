# rule-providers File Content

Rule providers are divided by `behavior` into `classical`, `domain`, and `ipcidr`, and by `format` into `yaml`, `text`, `mrs`, and `domain-set`.

`yaml` lists entries line by line under the `payload:` (or `rules:`) key. `text` and `domain-set` list entries line by line, skipping empty lines and lines starting with `#` or `//`. `mrs` is a binary format used only for `domain` and `ipcidr`.

## classical

A `classical` entry is the condition part of a [routing rule](../rules/index.md) without a target, such as `DOMAIN-SUFFIX,google.com`. The target is decided by the `RULE-SET` rule that references it.

Entries may carry the additional parameters `no-resolve`, `src`, and `extended-matching`. Inside logical rules, only `no-resolve` and `src` are recognized.

The supported rule types are the same as in `rules`, but `MATCH`, `SUB-RULE`, and `SCRIPT` must not appear, including inside logical rules.

`RULE-SET` cannot be an entry on its own; it can only appear inside `AND` / `OR` / `NOT`, and the referenced provider must declare `behavior: domain` or `ipcidr`.

Entries that cannot be parsed are skipped with a warning, and the rest take effect as usual.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - DOMAIN-SUFFIX,google.com
    - DOMAIN-KEYWORD,google
    - DOMAIN,ad.com
    - SRC-IP-CIDR,192.168.1.201/32
    - IP-CIDR,127.0.0.0/8
    - GEOIP,CN
    - DST-PORT,80
    - SRC-PORT,7777
    ```

=== "text"
    ```text
    DOMAIN-SUFFIX,google.com
    DOMAIN-KEYWORD,google
    DOMAIN,ad.com
    SRC-IP-CIDR,192.168.1.201/32
    IP-CIDR,127.0.0.0/8
    GEOIP,CN
    DST-PORT,80
    SRC-PORT,7777
    ```

## domain

A `domain` entry is a domain wildcard pattern:

- `books.itunes.apple.com` matches only that domain itself;
- `+.example.com` matches `example.com` and all of its subdomains;
- `.blogger.com` matches only subdomains of `blogger.com`, not `blogger.com` itself;
- the `*` in `*.example.com` matches only one label, such as `www.example.com`, not `a.b.example.com` and not `example.com` itself; `*` must occupy a whole label, so `*.*.microsoft.com` matches two labels.

Entries that cannot be parsed are skipped with a warning, and the rest take effect as usual.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - '.blogger.com'
    - '*.*.microsoft.com'
    - 'books.itunes.apple.com'
    ```

=== "text"
    ```text
    .blogger.com
    *.*.microsoft.com
    books.itunes.apple.com
    ```

### domain-set

`format: domain-set` is the same as a `domain` provider in `text` format, with one difference: a line starting with `.` also covers the domain itself, so `.example.com` is equivalent to `+.example.com` in `text`.

## ipcidr

An `ipcidr` entry is an IP network with a prefix length, IPv4 or IPv6, such as `10.0.0.1/32`. Bare IP addresses are not recognized, except during inference when `behavior` is omitted; see below.

Entries that cannot be parsed are skipped with a warning, and the rest take effect as usual.

=== "yaml"
    ```{.yaml linenums="1"}
    payload:
    - '192.168.1.0/24'
    - '10.0.0.1/32'
    ```

=== "text"
    ```text
    192.168.1.0/24
    10.0.0.1/32
    ```

## When behavior and format are omitted

Both `behavior` and `format` can be omitted and inferred from the content:

- Format: content with an `.mrs` file header is recognized as `mrs`, content with a `payload:` or `rules:` key as `yaml`, and everything else as `text`; `domain-set` is not inferred and must be given explicitly. When `format` is omitted, the flow form `payload: [a.com, b.com]` and the JSON form are also recognized; when `format: yaml` is given explicitly, only line-by-line `- entry` items are recognized. Content starting with `<` and YAML mappings without a `payload:` / `rules:` key are rejected.
- Behavior: rule-line entries are `classical`, except that entries that are all `DOMAIN` and `DOMAIN-SUFFIX` with plain domain values are `domain` (a value such as `DOMAIN-SUFFIX,+.example.com` or `DOMAIN,*.example.com` is not a plain domain and infers `classical`), and entries that are all `IP-CIDR` and `IP-CIDR6` with a prefix length are `ipcidr` (a bare IP such as `IP-CIDR,10.0.0.1` has no prefix length and infers `classical`); bare domain lines form a `domain` provider, and bare network and bare IP lines form an `ipcidr` provider; when the two are mixed, both domains and networks are matched and the inferred `behavior` is recorded as `classical`.
