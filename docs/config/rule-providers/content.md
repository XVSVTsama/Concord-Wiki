# rule-providers 文件内容

规则集合按 `behavior` 分为 `classical`、`domain`、`ipcidr`，按 `format` 分为 `yaml`、`text`、`mrs`、`domain-set`。

`yaml` 以 `payload:`（或 `rules:`）为键逐行列出条目。`text` 与 `domain-set` 逐行列出，空行和以 `#`、`//` 开头的行跳过。`mrs` 为二进制格式，仅用于 `domain` 与 `ipcidr`。

## classical

`classical` 条目是[路由规则](../rules/index.md)的条件部分，不带目标，如 `DOMAIN-SUFFIX,google.com`。目标由引用它的 `RULE-SET` 规则决定。

条目可带 `no-resolve`、`src`、`extended-matching` 附加参数。逻辑规则内只认 `no-resolve`、`src`。

支持的规则类型与 `rules` 相同，但不能出现 `MATCH`、`SUB-RULE`、`SCRIPT`，逻辑规则内也不能。

`RULE-SET` 不能单独作条目，只能出现在 `AND` / `OR` / `NOT` 内，且所引集合须声明 `behavior: domain` 或 `ipcidr`。

无法解析的条目跳过并警告，其余照常生效。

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

`domain` 条目是域名通配模式：

- `books.itunes.apple.com` 只匹配该域名本身；
- `+.example.com` 匹配 `example.com` 及其全部子域名；
- `.blogger.com` 只匹配 `blogger.com` 的子域名，不含 `blogger.com` 本身；
- `*.example.com` 中的 `*` 只匹配一级域名，如 `www.example.com`，不匹配 `a.b.example.com`，也不匹配 `example.com` 本身；`*` 必须单独占一级，如 `*.*.microsoft.com` 匹配两级。

无法解析的条目跳过并警告，其余照常生效。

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

`format: domain-set` 与 `text` 格式的 `domain` 集合相同，只有一处区别：以 `.` 开头的行同时覆盖该域名本身，即 `.example.com` 等同 `text` 中的 `+.example.com`。

## ipcidr

`ipcidr` 条目是带前缀长度的 IP 网段，IPv4 与 IPv6 均可，如 `10.0.0.1/32`。裸 IP 不认，只在省略 `behavior` 推断时认，见下文。

无法解析的条目跳过并警告，其余照常生效。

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

## 省略 behavior 与 format 时

`behavior` 与 `format` 都可以省略，由内容推断：

- 格式：`.mrs` 文件头识别为 `mrs`，带 `payload:` 或 `rules:` 键的识别为 `yaml`，其余为 `text`；`domain-set` 不推断，须显式填写。省略 `format` 时还认流式写法 `payload: [a.com, b.com]` 与 JSON 写法；显式填写 `format: yaml` 时只认逐行的 `- 条目`。以 `<` 开头的内容和不带 `payload:` / `rules:` 键的 YAML 映射会被拒绝。
- 行为：规则行条目为 `classical`，但全部是值是 plain domain 的 `DOMAIN` 与 `DOMAIN-SUFFIX` 时为 `domain`（如 `DOMAIN-SUFFIX,+.example.com`、`DOMAIN,*.example.com` 的值不是 plain domain，推断为 `classical`）、全部是值带前缀长度的 `IP-CIDR` 与 `IP-CIDR6` 时为 `ipcidr`（如 `IP-CIDR,10.0.0.1` 的裸 IP 无前缀长度，推断为 `classical`）；裸域名行构成 `domain` 集合，裸网段与裸 IP 行构成 `ipcidr` 集合；两者混合时域名与网段都匹配，推断的 `behavior` 记为 `classical`。
