---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

`mitm` 开启 HTTPS 拦截。`hostname` 命中的主机解密 TLS，读取 HTTP 请求与响应。
明文 HTTP 同样处理。未命中的连接原样转发，不解密。

!!! warning "证书信任"
    解密需要设备信任 Concord 的 CA。CA 不受信任时 HTTPS 原样转发，
    只处理明文 HTTP（见 `decrypt-tls`）。伪造的叶子证书有效期 45 天，
    提前 1 小时生效，满 15 天后重新签发。生成的 CA 有效期 10 年。

## 处理顺序

| 阶段 | 请求 | 响应 |
|---|---|---|
| 1 | 请求头重写 | 响应头重写 |
| 2 | URL 重写与 Map Local | 响应体重写 |
| 3 | 请求体 mock | 响应脚本 |
| 4 | 请求体重写 | |
| 5 | 请求脚本 | |

重写行语法见[重写行](rewrite.md)，脚本见[脚本](script.md)，
模块见[模块总览](modules/index.md)。

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "*.example.com"
    - "-ads.example.com"
  skip-server-cert-verify: false
  h2: false
  url-rewrite:
    - '^https://ads\.example\.com/ _ reject'
  header-rewrite:
    - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
  body-rewrite:
    - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
  map-local:
    - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

各列表的每一项是一行规则，空行与 `#` 开头的行忽略。读不懂的行跳过，
并在加载报告中以 `mitm_line` 警告指出行号与原因，其余行照常生效。
`hostname` 一行中读不懂的条目只跳过该条目，其余条目照常生效；
`client-source-address` 保留出错条目之前的条目，其后的不再读。
整个 `mitm` 段读不懂时 MITM 关闭。


| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `enable` | 布尔 | `false` | 开启 MITM |
| `hostname` | 列表 | 空 | 解密的主机 |
| `hostname-disabled` | 列表 | 空 | 从合并后的 hostname 中取出的条目 |
| `skip-server-cert-verify` | 布尔 | `false` | 不校验上游服务器证书 |
| `skip-server-cert-verify-hostname` | 列表 | 空 | 单独免校验的主机 |
| `client-source-address` | 列表 | 空（全部） | 只为这些来源的客户端解密 |
| `auto-quic-block` | 布尔 | `true` | 丢弃命中主机的 UDP 流迫使回退 TCP |
| `url-rewrite` | 列表 | 空 | URL 重写行 |
| `header-rewrite` | 列表 | 空 | 请求头/响应头重写行 |
| `body-rewrite` | 列表 | 空 | 请求体/响应体重写行 |
| `map-local` | 列表 | 空 | 以本地数据直接应答 |
| `request-body-mock` | 列表 | 空 | 以本地数据替换请求体 |
| `script` | 列表 | 空 | QuickJS 脚本行 |
| `decrypt-tls` | 布尔 | 未设置 | 关闭时只处理明文 HTTP |
| `ca-fingerprint` | 字符串 | 空 | 宿主已验证的 CA 指纹 |
| `h2` | 布尔 | `false` | 对客户端提供 HTTP/2 |
| `limits` | 映射 | 空 | 资源上限 |
| `modules` | 列表 | 空 | 生效的模块 |
| `module-policy` | 映射 | 空 | 模块策略名到出站名的映射 |
| `module-language` | 字符串 | 空 | 模块需求判定读取的语言 |


## enable

开启 MITM，默认关闭。

可选值 `true/false`，默认 `false`

## <span class="concord-new-field">hostname</span>

解密的主机列表，默认为空。语法见下文。

## <span class="concord-new-field">hostname-disabled</span>

从合并后的 `hostname` 中取出的条目，按原文匹配，排除标记与端口一并计。
只覆盖它的条目不受影响。默认为空。

```{.yaml linenums="1"}
mitm:
  hostname-disabled: []
```

## skip-server-cert-verify

不校验上游服务器证书，默认关闭。

可选值 `true/false`，默认 `false`

## <span class="concord-new-field">skip-server-cert-verify-hostname</span>

`skip-server-cert-verify` 关闭时，单独免校验的主机列表。语法同 `hostname`，默认为空。

```{.yaml linenums="1"}
mitm:
  skip-server-cert-verify-hostname: []
```

## <span class="concord-new-field">client-source-address</span>

只为这些来源地址或 CIDR 的客户端解密，`-` 前缀为排除。空为全部客户端。

```{.yaml linenums="1"}
mitm:
  client-source-address: []
```

## <span class="concord-new-field">auto-quic-block</span>

默认开启。TLS 可解密且来源符合 `client-source-address` 时，
丢弃发往 `hostname` 命中主机与端口的新 UDP 流，不检查载荷是否为 QUIC，
迫使客户端回退到可解密的 TCP/TLS。无端口的 `hostname` 条目只覆盖 80 与 443 端口。

```{.yaml linenums="1"}
mitm:
  auto-quic-block: true
```

## <span class="concord-new-field">url-rewrite</span>

URL 重写行，默认为空。语法见[重写行](rewrite.md#url-rewrite)。

## <span class="concord-new-field">header-rewrite</span>

请求头/响应头重写行，默认为空。语法见[重写行](rewrite.md#header-rewrite)。

## <span class="concord-new-field">body-rewrite</span>

请求体/响应体重写行，默认为空。语法见[重写行](rewrite.md#body-rewrite)。

## <span class="concord-new-field">map-local</span>

以本地数据直接应答请求的行，默认为空。语法见[重写行](rewrite.md#map-local)。

## <span class="concord-new-field">request-body-mock</span>

以本地数据替换请求体的行，参数同 `map-local`，但不带 `status-code`。默认为空。

```{.yaml linenums="1"}
mitm:
  request-body-mock: []
```

## <span class="concord-new-field">script</span>

QuickJS 脚本行，默认为空。语法见[脚本](script.md)。

## <span class="concord-new-field">decrypt-tls</span>

关闭时 HTTPS 原样转发，只处理明文 HTTP。默认未设置，
通常由宿主应用按 CA 信任状态写入。

```{.yaml linenums="1"}
mitm:
  # decrypt-tls: false
```

## <span class="concord-new-field">ca-fingerprint</span>

宿主已验证的 CA 指纹，TLS 只用这张 CA 解密。默认为空，通常由宿主应用写入。

```{.yaml linenums="1"}
mitm:
  ca-fingerprint: ""
```

## h2

对客户端提供 HTTP/2，默认关闭。对服务器始终提供。

可选值 `true/false`，默认 `false`

## <span class="concord-new-field">modules</span>

生效的模块列表，默认为空。见[模块总览](modules/index.md)。

## <span class="concord-new-field">module-policy</span>

模块策略名到配置出站名的映射，默认为空。见[模块总览](modules/index.md)示例。

## <span class="concord-new-field">module-language</span>

模块需求判定读取的语言，默认为空。

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">hostname 语法</span>

每行是逗号分隔的主机条目。条目为通配模式（`*`、`?`），不区分大小写：

- `-` 前缀表示排除，如 `-ads.example.com`；
- `:端口` 后缀把条目限定到该端口，如 `api.example.com:8443`，IPv6 地址用方括号；
- `<ip-address>`、`<ipv4-address>`、`<ipv6-address>` 表示以 IP 地址直连、无 SNI 名称的服务器；
- `<simple-hostname>` 表示不带点的名称；
- 令牌条目不带端口，同样可用 `-` 排除；
- 末尾的 `.` 忽略，如 `api.example.com.` 与 `api.example.com` 相同；
- 裸写的 IPv6 地址（多个 `:`）不限定端口，限定端口时用方括号，如 `[fd7a::1]:8443`。

`client-source-address` 每行是逗号分隔的地址或 CIDR，`-` 前缀排除。
在 TUN 下本机应用的来源是 TUN 地址，只列其他客户端的列表不会解密本机流量。

## <span class="concord-new-field">limits</span>

`limits` 中为正数的字段覆盖缺省值，零或负数保持缺省。各平台缺省相同。

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

| 字段 | 默认 | 说明 |
|---|---|---|
| `script-concurrency` | `4` | 引擎级脚本并发 |
| `max-body-size` | `10 MiB` | 正文处理上限（字节） |
| `body-buffer` | `80 MiB` | 正文共享缓冲池 |
| `script-memory` | `480 MiB` | QuickJS 堆总量 |
| `capture-entries` | `2000` | HTTP 捕获记录数上限 |
| `capture-bytes` | `64 MiB` | 捕获正文字节上限 |
| `certificate-cache` | `1024` | 叶子证书 LRU 容量 |
| `max-sessions` | `0`（不限） | 并发解密 TLS 会话上限 |

- ***`script-concurrency`*** 默认 `4`。引擎级脚本并发，HTTP、任务与钩子脚本共享
- ***`max-body-size`*** 默认 `10 MiB`。正文处理上限（字节）。
  超限响应原样通过，模块行自带 `max-size` 时除外
- ***`body-buffer`*** 默认 `80 MiB`。请求/响应正文共享缓冲池。
  未写时按 `2 × script-concurrency × max-body-size` 取，且不小于 `max-body-size`
- ***`script-memory`*** 默认 `480 MiB`。QuickJS 堆总量，
  单槽上限为其除以 `script-concurrency`。
  未写时按 `12 × script-concurrency × max-body-size` 取
- ***`capture-entries`*** 默认 `2000`。保留的 HTTP 捕获记录数上限
- ***`capture-bytes`*** 默认 `64 MiB`。捕获正文字节上限
- ***`certificate-cache`*** 默认 `1024`。伪造叶子证书 LRU 容量
- ***`max-sessions`*** 默认 `0`（不限）。并发解密 TLS 会话上限，超限连接原样转发

固定的脚本限额：`$persistentStore` 总量 8 MiB、单值 4 MiB。
`console.log` 为手动运行保留至多 200 行。`$httpClient` 至多跟随 20 次重定向，
`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。
