# 代理集合

代理集合可以从本地文件、远程 URL 或内联的 `payload` 载入节点，并供[代理组](../proxy-groups/index.md)通过 `use` 或 `include-all` 引用。文件或下载内容的格式见[文件内容](content.md)。

```{.yaml linenums="1"}
proxy-providers:
  provider1:
    type: http
    url: "https://example.com/subscription"
    path: ./proxy_providers/provider1.yaml
    interval: 3600
    proxy: DIRECT
    size-limit: 0
    header:
      User-Agent:
      - "concord"
      Authorization:
      - 'token 1231231'
    dialer-proxy: proxy
    age-secret-key: AGE-SECRET-KEY-1ZTQLLN0A4U3ZTT3DCZKYN0CGZEZQLWX2DFTXUWMT4ZHR0N2UG6LSW9NT0N
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300
      timeout: 5000
      lazy: true
      expected-status: 204
    override:
      tfo: false
      mptcp: false
      udp: true
      udp-over-tcp: false
      down: "50 Mbps"
      up: "10 Mbps"
      skip-cert-verify: true
      name-cert-verify: example.com
      dialer-proxy: proxy
      interface-name: tailscale0
      routing-mark: 233
      ip-version: ipv4-prefer
      additional-prefix: "provider1 prefix |"
      additional-suffix: "| provider1 suffix"
      proxy-name:
      - pattern: "IPLC-(.*?)倍"
        target: "iplc x $1"
    filter: "(?i)港|hk|hongkong|hong kong"
    exclude-filter: "xxx"
    exclude-type: "ss|http"
    payload:
      - name: "ss1"
        type: ss
        server: server
        port: 443
        cipher: chacha20-ietf-poly1305
        password: "password"
```

## name

必填，即 `proxy-providers` 下的键名，例如 `provider1`。名称不能重复，不能使用保留名 `default`。


## type

必填，指定节点来源，可选 `http`、`file` 或 `inline`。

* `http` 从 `url` 下载，并把内容缓存到 `path`。
* `file` 读取本地 `path` 指定的文件；文件一变就重新加载。
* `inline` 直接把节点写在 `payload` 里。

## url

`type: http` 时必填，是下载订阅内容的地址。

## path

`type: file` 时必填，表示要读取的文件路径；`type: http` 时可选，作为下载内容的缓存路径，省略后使用主目录下的 `proxies/<url 的 MD5>`。路径必须落在主目录内，不能经过符号链接，也不能位于 `etag-cache/` 内。

## interval

仅对 `type: http` 有意义，是定时更新的间隔，单位秒。填 `0` 或省略时不会定时更新，首次加载失败也不会重试；填正数时，首次加载失败会持续重试直到成功。

`type: http` 的更新使用由 [`etag-support`](../general.md#etag-support)（默认 `true`）控制的 ETag 条件请求。

## proxy

`type: http` 时，下载和更新经指定的节点或代理组完成。

## size-limit

`type: http` 时限制下载内容的最大字节数。正数表示采用这个上限；`0`、负数或省略时上限为 64 MiB。

## header

`type: http` 时附加的自定义 HTTP 请求头。每个头名对应字符串列表，也可以直接写一个字符串。

## dialer-proxy

给集合中的每个节点设置 [dialer-proxy](../proxies/index.md#dialer-proxy)，让它们经指定出站拨号。如果同时写了 `override.dialer-proxy`，以 `override` 中的值为准。

## age-secret-key

集合内容经过 age 加密时，在这里填写解密私钥。加密内容需为 [age-encryption.org/v1](https://age-encryption.org/v1) 的 ASCII armor 格式，私钥是 x25519 的 `AGE-SECRET-KEY-1...`；目前不支持 `AGE-SECRET-KEY-PQ-` 开头的后量子密钥。

## health-check

对集合节点做健康检查（延迟测试）。

### health-check.enable

是否启用健康检查，默认 `false`；关闭后不做定时测试。

### health-check.url

健康检查使用的地址。启用时填写；若留空，则不会定时测试。

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

启用后的定时检查间隔，单位秒。`0` 或省略时取 `300`。

### health-check.timeout

每次健康检查的超时时间，单位毫秒。`0` 或省略时使用宿主的延迟测试超时，宿主未设置则为 `5000`。

### health-check.lazy

默认 `true`。开启后，启动时的首轮测试仍会执行；后续只有在近期使用过该集合节点时才按间隔测试。

### health-check.expected-status

含义同代理组页面的[期望状态](../proxy-groups/index.md#expected-status)。

## override

覆盖集合里每个节点的字段；没有写出的字段沿用节点原值。支持以下字段：

### override.additional-prefix

给节点名称加上固定前缀。

### override.additional-suffix

给节点名称加上固定后缀。

### override.proxy-name

按正则表达式重命名节点。列表中的规则按顺序逐条执行，每项都必须给出 `pattern`（匹配正则）与 `target`（替换文本），替换文本可以使用 `$1`、`${1}` 等捕获组引用；后接字母、数字或下划线时写作 `${1}` 形式。重命名发生在添加 `additional-prefix` / `additional-suffix` 之前。

### override.tfo

覆写节点的 [tfo](../proxies/index.md#tfo) 开关。

### override.mptcp

覆写节点的 [mptcp](../proxies/index.md#mptcp) 开关。

### override.udp

覆写节点的 [udp](../proxies/index.md#udp) 开关。

### override.udp-over-tcp

覆写 Shadowsocks 节点的 [udp-over-tcp](../proxies/ss.md#udp-over-tcp) 开关。

### override.up

覆写 Hysteria / Hysteria2 节点的 [up](../proxies/hysteria2.md#up) 带宽。

### override.down

覆写 Hysteria / Hysteria2 节点的 [down](../proxies/hysteria2.md#down) 带宽。

### override.skip-cert-verify

覆写节点的 [skip-cert-verify](../proxies/tls.md#skip-cert-verify) 选项。

### override.name-cert-verify

覆写节点的 [name-cert-verify](../proxies/tls.md#name-cert-verify) 选项。

### override.dialer-proxy

覆写节点的 [dialer-proxy](../proxies/index.md#dialer-proxy) 选项。

### override.interface-name

覆写节点的 [interface-name](../proxies/index.md#interface-name) 选项。

### override.routing-mark

覆写节点的 [routing-mark](../proxies/index.md#routing-mark) 选项。

### override.ip-version

覆写节点的 [ip-version](../proxies/index.md#ip-version) 选项。

## filter

按名称筛选节点，关键词或正则表达式均可，多个正则以反引号分隔。

每个分段按集合中的原始顺序处理，匹配时以节点当时的名称为准；同一分段内，同一个名称只会输出一次。由于 `override` 会原地改名，后续分段可能命中改名后的新名称，于是同一原始节点再次输出并再次改名，所以最终列表里可能出现多个副本。

`filter`、`exclude-filter` 与 `override.proxy-name` 中的正则按 Rust `regex` 语义匹配；不支持 `.NET` 专有语法（例如 `(?n)` 选项或 `\cA` 控制字符转义），这类模式会让配置加载失败。

## exclude-filter

按名称排除节点，关键词或正则表达式均可，多个正则以反引号分隔；命中任意一段即排除。

## exclude-type

按节点类型排除，多个类型以 `|` 分隔。比较对象是配置文件里的 `type` 值（例如 `ss`、`vmess`），不区分大小写。

## payload

节点列表。`type: inline` 时它就是集合的全部内容；`type: http` 或 `file` 时它是备用节点，在首次成功加载到集合内容之前顶替使用。
