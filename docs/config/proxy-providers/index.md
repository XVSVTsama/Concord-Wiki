# 代理集合

从文件、HTTP 地址或 `payload` 加载节点，供[代理组](../proxy-groups/index.md)以 `use` 或 `include-all` 引入。文件内容见[文件内容](content.md)。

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

必须，`proxy-providers` 下的键名，如 `provider1`。不可重复，不可为 `default`。

与带 `proxies` 成员的[代理组](../proxy-groups/index.md#name)同名时，配置加载失败。

## type

必须，集合来源类型，可选 `http` / `file` / `inline`。

* `http` 从 `url` 下载，缓存到 `path`。
* `file` 从本地文件 `path` 读取，文件变化后自动重新加载。
* `inline` 的节点直接写在 `payload` 中。

## url

`type: http` 时必须，下载地址。

## path

`type: file` 时必须，文件路径。`type: http` 时可选，为下载内容的缓存路径，不填写时使用主目录下 `proxies/<url 的 MD5>`。

路径须在主目录（启动参数 `-d` 指定）之内，不能经过符号链接。超出时配置加载失败，并指出集合与路径。

## interval

`type: http` 时的定时更新间隔，单位为秒。`0` 或不填写表示不定时更新；首次加载失败时会重试直至成功。

## proxy

`type: http` 时经指定节点或代理组下载、更新。

## size-limit

`type: http` 时限制下载内容的最大大小，单位为字节。正数即为上限；`0`、负数或不填写时上限为 64 MiB。

## header

`type: http` 时的自定义 HTTP 请求头，值为字符串列表。

## dialer-proxy

为集合中每个节点设置 [dialer-proxy](../proxies/index.md#dialer-proxy)，经指定出站拨号。同时填写 `override.dialer-proxy` 时以 `override` 中的值为准。

## age-secret-key

内容为 age 加密时填写解密私钥。加密内容为 [age-encryption.org/v1](https://age-encryption.org/v1) 的 ASCII armor 格式。

私钥为 x25519 类型的 `AGE-SECRET-KEY-1...`，不支持后量子私钥 `AGE-SECRET-KEY-PQ-1...`。私钥格式不正确时配置加载失败。

核心不会主动把公钥发送给服务器，需要时自行在 `header` 中设置 `X-Age-Public-Key`，或通过其他方式交给内容提供方。

## health-check

健康检查（延迟测试）。

### health-check.enable

是否启用，默认 `false`。关闭时不进行定时测试。

### health-check.url

健康检查地址，启用时填写。不填写时不进行定时测试。推荐使用以下地址之一：

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

健康检查间隔，单位为秒。启用时为 `0` 或不填写则为 `300`。

### health-check.timeout

健康检查超时时间，单位为毫秒。`0` 或不填写时用宿主的延迟测试超时，宿主未设置时为 `5000`。

### health-check.lazy

懒惰状态，默认为 `true`，不使用该集合节点时不进行测试。

### health-check.expected-status

参阅[期望状态](../proxy-groups/index.md#expected-status)。

## override

覆写集合中每个节点的内容。未填写的字段保留节点原值。支持以下字段：

### override.additional-prefix

为节点名称添加固定前缀。

### override.additional-suffix

为节点名称添加固定后缀。

### override.proxy-name

对节点名称进行正则替换，按顺序逐条执行。`pattern` 与 `target` 必须填写，分别为匹配正则与替换目标，可用 `$1` 等引用捕获组。

替换在添加 `additional-prefix` / `additional-suffix` 之前进行。

### override.其余配置项

以下字段直接写入每个节点，含义与节点同名字段相同：

* [tfo](../proxies/index.md#tfo)
* [mptcp](../proxies/index.md#mptcp)
* [udp](../proxies/index.md#udp)
* [udp-over-tcp](../proxies/ss.md#udp-over-tcp)（Shadowsocks）
* [up / down](../proxies/hysteria2.md#updown)（Hysteria / Hysteria2）
* [skip-cert-verify](../proxies/tls.md#skip-cert-verify)
* [name-cert-verify](../proxies/tls.md#name-cert-verify)
* [dialer-proxy](../proxies/index.md#dialer-proxy)
* [interface-name](../proxies/index.md#interface-name)
* [routing-mark](../proxies/index.md#routing-mark)
* [ip-version](../proxies/index.md#ip-version)

## filter

筛选名称满足关键词或[正则表达式](https://github.com/ziishaned/learn-regex/blob/master/translations/README-cn.md)的节点。可用 `` ` `` 分隔多个正则。

节点按分段顺序分组输出，同一节点只出现一次。筛选后无节点剩余时集合加载失败。

## exclude-filter

排除名称满足关键词或正则表达式的节点，写法同 `filter`，可用 `` ` `` 分隔多个正则。

## exclude-type

按节点类型排除，不支持正则表达式，以 `|` 分隔多个类型。比较配置文件中的 `type` 值（如 `ss`、`vmess`），不区分大小写。

## payload

节点列表。`type: inline` 时为集合内容。`type: http` / `file` 时为备用节点，在首次成功加载集合内容之前使用。
