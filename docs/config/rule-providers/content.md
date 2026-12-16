# rule-providers 文件内容

规则集合按 `behavior` 分为 `classical`、`domain`、`ipcidr` 三种内容，按 `format` 分为 `yaml`、`text`、`mrs`、`domain-set` 四种格式。`yaml` 格式以 `payload:`（或 `rules:`）为键、条目逐行列出；`text` 与 `domain-set` 格式逐行列出条目，空行以及以 `#`、`//` 开头的行会被跳过；`mrs` 为二进制格式，仅用于 `domain` 与 `ipcidr`。

## classical

`classical` 条目是[路由规则](../rules/index.md)的条件部分，不带目标，如 `DOMAIN-SUFFIX,google.com`；命中集合时由引用它的 `RULE-SET` 规则决定目标。条目可以带 `no-resolve`、`src`、`extended-matching` 附加参数。

条目支持的规则类型与 `rules` 相同，但顶层不能是 `MATCH`、`SUB-RULE` 或 `SCRIPT`；`RULE-SET` 只能出现在 `AND` / `OR` / `NOT` 逻辑规则内，且所引用的集合须声明 `behavior: domain` 或 `ipcidr`。无法解析的条目会被跳过并给出警告，其余条目照常生效。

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
- `*.*.microsoft.com` 中的 `*` 为通配符。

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

`format: domain-set` 的内容与 `text` 格式的 `domain` 集合相同，只有一处区别：以 `.` 开头的行同时覆盖该域名本身，即 `.example.com` 等同于 `text` 格式中的 `+.example.com`。

## ipcidr

`ipcidr` 条目是 IP 网段，IPv4 与 IPv6 均可。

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

- 格式：`.mrs` 文件头识别为 `mrs`；带 `payload:` 或 `rules:` 键的内容识别为 `yaml`；其余识别为 `text`。`domain-set` 不会被推断，需要显式填写。省略 `format` 时，以 `<` 开头的内容、以及不带 `payload:` / `rules:` 键的 YAML 映射会被拒绝。
- 行为：条目是规则行时为 `classical`，但全部是 `DOMAIN` 与 `DOMAIN-SUFFIX` 时为 `domain`，全部是 `IP-CIDR` 时为 `ipcidr`；裸域名行构成 `domain` 集合，裸网段行构成 `ipcidr` 集合；裸域名与裸网段混合的列表两者都匹配，按 `classical` 报告。
