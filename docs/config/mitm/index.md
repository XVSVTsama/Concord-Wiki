---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

MITM 让你查看和修改 HTTP 请求与响应。写进 `hostname` 的 HTTPS 主机会被解密，
明文 HTTP 也会处理；其他连接原样转发，不解密。

先从最小配置开始：

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

这样只有 `api.example.com` 会被解密，前提是设备已经信任 Concord 的 CA。
如果 CA 还不受信任，HTTPS 会原样转发，只处理明文 HTTP（见
[`decrypt-tls`](#decrypt-tls)）。生成的 CA 有效期 10 年；为每个主机签发的
叶子证书有效期 45 天，提前 1 小时生效，满 15 天后重新签发。

## 先选你要做的事

- **改 URL、拒绝请求或重定向**：用 [`url-rewrite`](rewrite.md#url-rewrite)。
- **增删改请求头或响应头**：用 [`header-rewrite`](rewrite.md#header-rewrite)。
- **改请求体或响应体，包括 JSON**：用 [`body-rewrite`](rewrite.md#body-rewrite)。
- **不访问上游，直接返回本地数据**：用 [`map-local`](rewrite.md#map-local)；
  只替换发往上游的请求体，用 [`request-body-mock`](rewrite.md#request-body-mock)。
- **用 JavaScript 处理复杂逻辑**：看[脚本](script.md)。
- **直接使用现成模块**：看[模块总览](modules/index.md)，支持 Surge、Loon、
  Quantumult X 与 Stash 格式。

## 处理顺序 {#处理顺序}

请求从客户端发出时，依次经过：

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

响应返回客户端前，依次经过：

**响应头重写 → 响应体重写 → 响应脚本**

因此，后面的步骤看到的是前面已经改过的内容。具体每一类怎样选行、怎样执行，
见[重写行](rewrite.md)和[脚本](script.md)。

## 常用字段

### enable {#enable}

开启 MITM 的开关。布尔值，可选 `true/false`，默认 `false`。

### <span class="concord-new-field">hostname</span> {#hostname}

要解密的主机列表，默认为空。没写进来的 HTTPS 主机不会被解密。

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

上例解密 `example.com` 的子域名，但排除 `ads.example.com`。

#### <span class="concord-new-field">hostname 语法</span> {#hostname-语法}

每一项可以是逗号分隔的多个主机条目。条目支持通配模式（`*`、`?`），
不区分大小写：

- `-` 前缀表示排除，如 `-ads.example.com`；
- `:端口` 后缀把条目限定到该端口，如 `api.example.com:8443`；
  IPv6 地址用方括号；
- `<ip-address>`、`<ipv4-address>`、`<ipv6-address>` 表示以 IP 地址直连、
  无 SNI 名称的服务器；
- `<simple-hostname>` 表示不带点的名称；
- 上面这些令牌条目不带端口，同样可用 `-` 排除；
- 末尾的 `.` 会被忽略，如 `api.example.com.` 与 `api.example.com` 相同；
- 裸写的 IPv6 地址（多个 `:`）不限定端口；限定端口时用方括号，
  如 `[fd7a::1]:8443`。

## 按需调整

下面这些字段只在你遇到对应情况时才需要改。

### <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

列表，默认为空。它从合并后的 `hostname` 中取出指定条目，按原文匹配，
排除标记与端口也一并计。只覆盖它的条目不受影响。

### skip-server-cert-verify {#skip-server-cert-verify}

布尔值，可选 `true/false`，默认 `false`。开启后不校验上游服务器证书。
通常保持关闭；只有上游证书本身无法通过校验、而你又确知目标可信时才需要。

### <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

列表，默认为空。当 `skip-server-cert-verify` 关闭时，
这里单独列出免校验的主机。语法同 [`hostname`](#hostname)。

### <span class="concord-new-field">client-source-address</span> {#client-source-address}

列表，默认为空，表示全部客户端。填了以后，只为这些来源地址或 CIDR 的
客户端解密；每项也可以是逗号分隔的多个地址或 CIDR，`-` 前缀表示排除。

在 TUN 下，本机应用的来源是 TUN 地址。只列其他客户端时，
本机流量不会被解密。

### <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

布尔值，默认 `true`。当 TLS 可以解密、且来源符合
`client-source-address` 时，它会丢弃发往 `hostname` 命中主机与端口的新
UDP 流，不检查载荷是否为 QUIC，迫使客户端回退到可解密的 TCP/TLS。
无端口的 `hostname` 条目只覆盖 80 与 443 端口。

### h2 {#h2}

布尔值，可选 `true/false`，默认 `false`。开启后对客户端提供 HTTP/2；
对服务器始终提供。

## 重写、脚本与模块

这些列表默认为空，每一项是一行规则。空行与 `#` 开头的行会被忽略。

### <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

改写 URL、重定向或拒绝请求。语法见[重写行](rewrite.md#url-rewrite)。

### <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

增删改请求头或响应头。语法见[重写行](rewrite.md#header-rewrite)。

### <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

用正则或 jq 改写请求体或响应体。语法见[重写行](rewrite.md#body-rewrite)。

### <span class="concord-new-field">map-local</span> {#map-local}

用本地数据直接应答请求，不访问上游。语法见[重写行](rewrite.md#map-local)。

### <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

用本地数据替换请求体，再发往上游。参数同 `map-local`，但不带
`status-code`。语法见[重写行](rewrite.md#request-body-mock)。

### <span class="concord-new-field">script</span> {#script}

QuickJS 脚本行。语法与运行时 API 见[脚本](script.md)。

### <span class="concord-new-field">modules</span> {#modules}

要启用的模块列表。怎样声明模块、参数和策略映射，见
[模块总览](modules/index.md)。

### <span class="concord-new-field">module-policy</span> {#module-policy}

映射，默认为空。把模块里写的策略名对应到你配置中的出站名。
例子见[模块总览](modules/index.md)。

## 通常不用手写

下面这些字段主要由客户端填写或只在调资源上限时使用。
你只想让 MITM 工作时，可以先跳过。

### <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

布尔值，默认未设置。关闭时 HTTPS 原样转发，只处理明文 HTTP。
通常由宿主应用按 CA 信任状态写入，你不用管。

### <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

字符串，默认为空。记录宿主已经验证的 CA 指纹，TLS 只用这张 CA 解密。
通常由宿主应用写入，你不用管。

### <span class="concord-new-field">module-language</span> {#module-language}

字符串，默认为空。模块需求判定读取的语言，如 `zh-Hans`。

### <span class="concord-new-field">limits</span> {#limits}

映射，默认为空，用来调整 MITM 的资源上限。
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
| `script-concurrency` | `4` | 引擎级脚本并发，HTTP、任务与钩子脚本共享 |
| `max-body-size` | `10 MiB` | 正文处理上限（字节）；超限响应原样通过，模块行自带 `max-size` 时除外 |
| `body-buffer` | `80 MiB` | 请求/响应正文共享缓冲池 |
| `script-memory` | `480 MiB` | QuickJS 堆总量；单槽上限为其除以 `script-concurrency` |
| `capture-entries` | `2000` | 保留的 HTTP 捕获记录数上限 |
| `capture-bytes` | `64 MiB` | 捕获正文字节上限 |
| `certificate-cache` | `1024` | 伪造叶子证书 LRU 容量 |
| `max-sessions` | `0`（不限） | 并发解密 TLS 会话上限；超限连接原样转发 |

没写 `body-buffer` 时，它按
`2 × script-concurrency × max-body-size` 取，且不小于 `max-body-size`。
没写 `script-memory` 时，它按
`12 × script-concurrency × max-body-size` 取。

另有几个固定的脚本限额：`$persistentStore` 总量 8 MiB、单值 4 MiB；
`console.log` 为手动运行保留至多 200 行；`$httpClient` 至多跟随
20 次重定向，`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。

## 组合示例

把常用能力放在一起时，大致是这样：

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

## 写错时会怎样

一行规则写错时，这一行会被跳过，其他行继续。加载报告会以 `mitm_line`
警告指出行号与原因。

`hostname` 中写错的条目只跳过该条目，其余条目继续；
`client-source-address` 会保留出错条目之前的条目，其后的不再读。
如果整个 `mitm` 段都无法读取，MITM 会关闭。
