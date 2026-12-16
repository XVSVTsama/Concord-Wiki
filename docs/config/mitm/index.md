---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

MITM 查看和修改 HTTP 请求与响应。写进 `hostname` 的 HTTPS 主机会被解密，
明文 HTTP 也会处理；其他连接原样转发，不解密。

`mitm` 段示例：

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

CA 受信任时，上例只解密 `api.example.com`。CA 不受信任时，HTTPS
原样转发，只处理明文 HTTP（见 [`decrypt-tls`](#decrypt-tls)）。

## <span class="concord-new-field">处理顺序</span> {#处理顺序}

请求从客户端发出时，依次经过：

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

响应返回客户端前，依次经过：

**响应头重写 → 响应体重写 → 响应脚本**

因此，后面的步骤看到的是前面已经改过的内容。各行类型见
[重写行](rewrite.md)与[脚本](script.md)。

## 启用（enable） {#enable}

开启 MITM 的开关。布尔值，可选 `true/false`，默认 `false`。

## <span class="concord-new-field">解密主机名（hostname）</span> {#hostname}

要解密的主机列表，默认为空。没写进来的 HTTPS 主机不会被解密。

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

上例解密 `example.com` 的子域名，但排除 `ads.example.com`。

### <span class="concord-new-field">主机名条目语法（hostname）</span> {#hostname-语法}

每一项可以是逗号分隔的多个主机条目。条目支持通配模式（`*`、`?`）；
仅大小写不同的写法等价：

`-` 前缀表示排除，如 `-ads.example.com`。

`:端口` 后缀把条目限定到该端口，如 `api.example.com:8443`；IPv6 地址用方括号。

`<ip-address>`、`<ipv4-address>`、`<ipv6-address>` 表示以 IP 地址直连、无 SNI 名称的服务器。

`<simple-hostname>` 表示不带点的名称。

上面这些令牌条目不带端口，同样可用 `-` 排除。

末尾带 `.` 与不带 `.` 等价，如 `api.example.com.` 与 `api.example.com` 相同。

裸写的 IPv6 地址（多个 `:`）不限定端口；限定端口时用方括号，如 `[fd7a::1]:8443`。

## <span class="concord-new-field">已禁用主机名（hostname-disabled）</span> {#hostname-disabled}

列表，默认为空。与 `hostname` 中完全相同的条目（包括 `-` 排除标记与
端口）不再生效；仅被这里的条目覆盖、写法不同的 `hostname` 条目仍生效。

## 跳过服务器证书验证（skip-server-cert-verify） {#skip-server-cert-verify}

布尔值，可选 `true/false`，默认 `false`。开启后不校验上游服务器证书。

## <span class="concord-new-field">免校验服务器证书的主机名（skip-server-cert-verify-hostname）</span> {#skip-server-cert-verify-hostname}

列表，默认为空。当 `skip-server-cert-verify` 关闭时，
这里单独列出免校验的主机。语法同 [`hostname`](#hostname)。

## <span class="concord-new-field">客户端来源地址（client-source-address）</span> {#client-source-address}

列表，默认为空，表示全部客户端。填了以后，只为这些来源地址或 CIDR 的
客户端解密；每项也可以是逗号分隔的多个地址或 CIDR，`-` 前缀表示排除。

在 TUN 下，本机应用的来源是 TUN 地址。只列其他客户端时，
本机流量不会被解密。

## <span class="concord-new-field">自动阻断 QUIC（auto-quic-block）</span> {#auto-quic-block}

布尔值，默认 `true`。当 TLS 可以解密、且来源符合
`client-source-address` 时，发往 `hostname` 命中主机与端口的新 UDP 流
都会被丢弃，无论载荷是否为 QUIC；客户端改用可解密的 TCP/TLS。
无端口的 `hostname` 条目只覆盖 80 与 443 端口。

## <span class="concord-new-field">客户端 HTTP/2（h2）</span> {#h2}

布尔值，可选 `true/false`，默认 `false`。开启后对客户端提供 HTTP/2；
对服务器始终提供。

## <span class="concord-new-field">URL 重写（url-rewrite）</span> {#url-rewrite}

列表，默认为空，每一项是一行规则。改写 URL、重定向或拒绝请求。
语法见[重写行](rewrite.md#url-rewrite)。

## <span class="concord-new-field">头部重写（header-rewrite）</span> {#header-rewrite}

列表，默认为空，每一项是一行规则。增删改请求头或响应头。
语法见[重写行](rewrite.md#header-rewrite)。

## <span class="concord-new-field">正文重写（body-rewrite）</span> {#body-rewrite}

列表，默认为空，每一项是一行规则。用正则或 jq 改写请求体或响应体。
语法见[重写行](rewrite.md#body-rewrite)。

## <span class="concord-new-field">本地数据应答（map-local）</span> {#map-local}

列表，默认为空，每一项是一行规则。用本地数据直接应答请求，不访问上游。
语法见[重写行](rewrite.md#map-local)。

## <span class="concord-new-field">请求体模拟替换（request-body-mock）</span> {#request-body-mock}

列表，默认为空，每一项是一行规则。用本地数据替换请求体，再发往上游。
参数同 `map-local`，但不带 `status-code`。
语法见[重写行](rewrite.md#request-body-mock)。

## <span class="concord-new-field">脚本行（script）</span> {#script}

列表，默认为空，每一项是一行规则。QuickJS 脚本行。
语法与运行时 API 见[脚本](script.md)。

## <span class="concord-new-field">模块列表（modules）</span> {#modules}

列表，默认为空。要启用的模块列表。模块声明、参数和策略映射见
[模块总览](modules/index.md)；支持 Surge、Loon、Quantumult X 与
Stash 格式。

## <span class="concord-new-field">模块策略映射（module-policy）</span> {#module-policy}

映射，默认为空。把模块里写的策略名对应到配置中的出站名。
示例见[模块总览](modules/index.md)。

## <span class="concord-new-field">解密 TLS（decrypt-tls）</span> {#decrypt-tls}

布尔值，默认未设置。关闭时 HTTPS 原样转发，只处理明文 HTTP。
该字段由宿主应用按 CA 信任状态写入。

## <span class="concord-new-field">CA 指纹（ca-fingerprint）</span> {#ca-fingerprint}

字符串，默认为空。记录宿主已经验证的 CA 指纹，TLS 只用这张 CA 解密。
该字段由宿主应用写入。

## <span class="concord-new-field">模块语言（module-language）</span> {#module-language}

字符串，默认为空。模块需求按此语言判定，如 `zh-Hans`。

## <span class="concord-new-field">资源上限（limits）</span> {#limits}

映射，默认为空，字段为 MITM 的资源上限。
其中为正数的字段会覆盖缺省值；写零或负数则保持缺省。各平台缺省相同。

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

| 字段 | 默认 | 说明 |
|---|---|---|
| `script-concurrency` | `4` | 同时运行的脚本数上限，HTTP、任务与钩子脚本合计计数 |
| `max-body-size` | `10 MiB` | 正文处理上限（字节） |
| `body-buffer` | `80 MiB` | 请求与响应正文合计的缓冲上限 |
| `script-memory` | `480 MiB` | 脚本内存总量上限；每个并发脚本的上限为其除以 `script-concurrency` |
| `capture-entries` | `2000` | 保留的 HTTP 捕获记录数上限 |
| `capture-bytes` | `64 MiB` | 捕获正文字节上限 |
| `certificate-cache` | `1024` | 缓存的叶子证书数量上限 |
| `max-sessions` | `0`（不限） | 并发解密 TLS 会话上限 |

没写 `body-buffer` 时，它的上限为
`2 × script-concurrency × max-body-size`，且不小于 `max-body-size`。
没写 `script-memory` 时，它的上限为
`12 × script-concurrency × max-body-size`。

脚本还有以下固定上限：`$persistentStore` 总量 8 MiB、单值 4 MiB；
`console.log` 为手动运行保留至多 200 行；`$httpClient` 至多跟随
20 次重定向，`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。

包含 `enable`、`hostname`、`skip-server-cert-verify`、`h2`、
`url-rewrite`、`header-rewrite`、`body-rewrite`、`map-local` 与
`script` 的示例：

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
