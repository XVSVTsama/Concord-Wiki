# rule-providers File Content

A rule collection uses `behavior` to distinguish entry meanings (`classical`, `domain`, `ipcidr`) and `format` to distinguish file organization (`yaml`, `text`, `mrs`, `domain-set`).

`yaml` lists entries line by line under a `payload:` (or `rules:`) key; `text` and `domain-set` write entries line by line directly, and empty lines and lines starting with `#` or `//` are ignored. `mrs` is a binary format and can only be used for `domain` and `ipcidr`. The three behaviors handle errors the same way: entries that fail to parse are skipped with a warning, and the remaining entries continue to take effect.

## classical

Each item in a `classical` collection is the condition part of a [routing rule](../rules/index.md), without its own target, such as `DOMAIN-SUFFIX,google.com`; where it goes is determined by the `RULE-SET` rule that references this collection.

Entries may carry the `no-resolve`, `src`, and `extended-matching` parameters; when written inside a logic rule, only `no-resolve` and `src` are recognized.

Regular expressions in conditions match with Rust `regex` semantics; an entry whose regular expression fails to compile is skipped with a warning, and the remaining entries stay in effect.

Available rule types are the same as in `rules`, but `MATCH`, `SUB-RULE`, and `SCRIPT` must not appear, and are likewise not allowed inside logic rules.

`RULE-SET` cannot appear as a top-level entry on its own; it can only appear inside `AND` / `OR` / `NOT`, and the referenced collection must explicitly declare `behavior: domain` or `ipcidr`.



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

A `domain` collection treats each line as a domain wildcard pattern:

- `books.itunes.apple.com`: matches only this exact domain;
- `+.example.com`: matches `example.com` and all of its subdomains;
- `.blogger.com`: matches the subdomains of `blogger.com`, but not `blogger.com` itself;
- `*.example.com`: `*` here covers only one label, for example matching `www.example.com` but not `a.b.example.com` and not `example.com` itself; `*` must occupy a whole label, so `*.*.microsoft.com` therefore represents two levels.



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

`format: domain-set` is read in basically the same way as a `text` `domain` collection; the only difference is the leading dot: a line starting with `.` also includes the domain itself, so `.example.com` is equivalent to `+.example.com` in the `text` form.

## ipcidr

Each line of an `ipcidr` collection is an IP network with a prefix length, for both IPv4 and IPv6, such as `10.0.0.1/32`. A bare IP without a prefix length is not accepted in this declaration form; it is recognized only when `behavior` is omitted and inferred from content, as described in the next section.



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

## When omitted

Both `behavior` and `format` may be omitted, and the parser determines them from the content:

- Format: if the content has an `.mrs` file header (zstd), it is treated as `mrs`; if it contains a `payload:` or `rules:` key, it is treated as `yaml`; otherwise it is handled as `text`. `domain-set` is not inferred automatically and must be declared explicitly. When `format` is not written, the flow form `payload: [a.com, b.com]` and JSON documents are also supported; when `format: yaml` is written explicitly, only line-by-line `- entry` items are read. Content starting with `<`, and YAML mappings without a `payload:` / `rules:` key, fail to load.
- Behavior: if there are rule lines (entries containing commas), they are usually handled as `classical`; however, if all lines are `DOMAIN` and `DOMAIN-SUFFIX` whose values are ordinary domains, it is inferred as `domain` (values containing wildcards such as `DOMAIN-SUFFIX,+.example.com` and `DOMAIN,*.example.com` do not count as ordinary domains and are still inferred as `classical`); if all lines are `IP-CIDR` and `IP-CIDR6` with prefix-length values, it is inferred as `ipcidr` (the bare IP in `IP-CIDR,10.0.0.1` lacks a prefix length and is inferred as `classical`). Bare domain lines without commas form a `domain` collection, and bare network and bare IP lines form an `ipcidr` collection; if bare domains and bare IPs appear together, the generated collection matches both domains and networks, and `behavior` is recorded as `classical`.
