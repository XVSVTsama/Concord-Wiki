# rule-providers 文件内容

一个规则集合用 `behavior` 区分条目含义（`classical`、`domain`、`ipcidr`），用 `format` 区分文件组织方式（`yaml`、`text`、`mrs`、`domain-set`）。

`yaml` 在 `payload:`（或 `rules:`）键下逐行列出条目；`text` 与 `domain-set` 直接逐行书写，空行以及以 `#`、`//` 开头的行会被忽略。`mrs` 是二进制格式，只能用于 `domain` 和 `ipcidr`。三种行为的容错方式一致：解析失败的条目会被跳过并给出警告，其余条目继续生效。

## classical

`classical` 集合中的每一项都是[路由规则](../rules/index.md)的条件部分，不带自己的目标，例如 `DOMAIN-SUFFIX,google.com`；具体去往哪里由引用这个集合的 `RULE-SET` 规则决定。

条目可以附带 `no-resolve`、`src`、`extended-matching` 参数；写在逻辑规则内部时，只识别 `no-resolve` 与 `src`。

条件中的正则表达式按 Rust `regex` 语义匹配；无法编译的正则条目会被跳过并记录警告，其余条目继续生效。

可用的规则类型与 `rules` 一致，但 `MATCH`、`SUB-RULE`、`SCRIPT` 不能出现，放在逻辑规则里同样不允许。

`RULE-SET` 不能作为顶层条目单独出现；它只能出现在 `AND` / `OR` / `NOT` 内，并且被引用的集合必须显式声明 `behavior: domain` 或 `ipcidr`。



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

`domain` 集合把每一行当作域名通配模式：

- `books.itunes.apple.com`：只匹配这个完整域名；
- `+.example.com`：匹配 `example.com` 以及它的所有子域名；
- `.blogger.com`：匹配 `blogger.com` 的各子域名，但不包含 `blogger.com` 本身；
- `*.example.com`：`*` 在这里只覆盖一级标签，例如可匹配 `www.example.com`，不匹配 `a.b.example.com`，也不匹配 `example.com` 本身；`*` 必须独占一级，`*.*.microsoft.com` 因而表示两级。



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

`format: domain-set` 的读取方式与 `text` 的 `domain` 集合基本一致，唯一的差别是前导点：以 `.` 开头的行会把域名本身也包含进来，因此 `.example.com` 相当于 `text` 写法里的 `+.example.com`。

## ipcidr

`ipcidr` 集合每行是一个带前缀长度的 IP 网段，IPv4 和 IPv6 都可以，例如 `10.0.0.1/32`。不带前缀长度的裸 IP 在这种声明方式下不被接受；只有省略 `behavior`、由内容推断时才会识别，详见下一节。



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

## 省略时

`behavior` 与 `format` 均可不写，解析器会根据内容判断：

- 格式：若内容带 `.mrs` 的文件头（zstd），视为 `mrs`；含 `payload:` 或 `rules:` 键时视为 `yaml`；其余按 `text` 处理。`domain-set` 不会自动推断，必须显式声明。未写 `format` 时，还支持流式写法 `payload: [a.com, b.com]` 与 JSON 文档；显式写了 `format: yaml` 时，则只读取逐行的 `- 条目`。开头为 `<` 的内容，以及没有 `payload:` / `rules:` 键的 YAML 映射，都会加载失败。
- 行为：若有规则行（含逗号的条目），通常按 `classical` 处理；但如果所有行都是值属于普通域名的 `DOMAIN` 与 `DOMAIN-SUFFIX`，则推断为 `domain`（像 `DOMAIN-SUFFIX,+.example.com`、`DOMAIN,*.example.com` 这类含通配符的值不算普通域名，仍推断为 `classical`）；所有行都为带前缀长度值的 `IP-CIDR` 与 `IP-CIDR6` 时推断为 `ipcidr`（`IP-CIDR,10.0.0.1` 的裸 IP 缺少前缀长度，会推断为 `classical`）。不含逗号的裸域名行组成 `domain` 集合，裸网段与裸 IP 行组成 `ipcidr` 集合；如果同时出现裸域名和裸 IP 行，生成的集合会同时匹配域名与网段，`behavior` 记为 `classical`。
