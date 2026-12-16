---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM 查看和修改 HTTP 请求与响应。

## <span class="concord-new-field">解密范围</span> {#scope}

### <span class="concord-new-field">hostname 中的 HTTPS</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

写进 `hostname` 的 HTTPS 主机会被解密。

### <span class="concord-new-field">明文 HTTP</span> {#scope-http}

```text
http://api.example.com/
```

明文 HTTP 也会处理。CA 不受信任时，HTTPS 原样转发，只处理明文 HTTP（见 [`decrypt-tls`](#decrypt-tls)）。

### <span class="concord-new-field">其他连接</span> {#scope-other}

```text
https://other.example.com/
```

其他连接原样转发，不解密。

## <span class="concord-new-field">处理顺序</span> {#处理顺序}

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**；**响应头重写 → 响应体重写 → 响应脚本**。因此，后面的步骤看到的是前面已经改过的内容。各行类型见[重写行](rewrite.md)与[脚本](script.md)。

## enable {#enable}

开启 MITM 的开关。布尔值，可选 `true/false`，默认 `false`。

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

要解密的主机列表，默认为空。没写进来的 HTTPS 主机不会被解密。

### <span class="concord-new-field">hostname 语法</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

仅大小写不同的写法等价。令牌条目不带端口。

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

排除。

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

限定到该端口。

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` 表示以 IP 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` 表示以 IPv4 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` 表示以 IPv6 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` 表示不带点的名称。

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

与不带 `.` 等价。

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

不限定端口。

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

列表，默认为空。

### <span class="concord-new-field">与 hostname 完全相同的条目</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

与 `hostname` 中完全相同的条目不再生效。相同包括 `-` 排除标记与端口。

### <span class="concord-new-field">写法不同的条目</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

仅被这里的条目覆盖、写法不同的 `hostname` 条目仍生效。

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

布尔值，可选 `true/false`，默认 `false`。开启后不校验上游服务器证书。

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

列表，默认为空。当 `skip-server-cert-verify` 关闭时，这里单独列出免校验的主机。

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

列表，默认为空。

### <span class="concord-new-field">空列表</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

空列表表示全部客户端。

### <span class="concord-new-field">来源地址与 CIDR</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

填了以后，只为这些来源地址或 CIDR 的客户端解密。

### <span class="concord-new-field">TUN 来源</span> {#client-source-address-tun}

在 TUN 下，本机应用的来源是 TUN 地址。只列其他客户端时，本机流量不会被解密。

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

布尔值，默认 `true`。

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

TLS 可以解密、且来源符合 `client-source-address` 时，发往 `hostname` 命中主机与端口的新 UDP 流都会被丢弃。无论载荷是否为 QUIC，客户端改用可解密的 TCP/TLS。

### <span class="concord-new-field">无端口的 hostname 条目</span> {#auto-quic-block-no-port}

无端口的 `hostname` 条目只覆盖 80 与 443 端口。

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

布尔值，可选 `true/false`，默认 `false`。开启后对客户端提供 HTTP/2；对服务器始终提供。

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

列表，默认为空。改写 URL、重定向或拒绝请求。语法见[重写行](url-rewrite.md#url-rewrite)。

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

列表，默认为空。增删改请求头或响应头。语法见[重写行](header-rewrite.md#header-rewrite)。

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

列表，默认为空。用正则或 jq 改写请求体或响应体。语法见[重写行](body-rewrite.md#body-rewrite)。

## <span class="concord-new-field">map-local</span> {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

列表，默认为空。用本地数据直接应答请求，不访问上游。语法见[重写行](map-local.md#map-local)。

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

列表，默认为空。用本地数据替换请求体，再发往上游。参数同 `map-local`，但不带 `status-code`。语法见[重写行](request-body-mock.md#request-body-mock)。

## <span class="concord-new-field">script</span> {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

列表，默认为空。QuickJS 脚本行。语法与运行时 API 见[脚本](script.md)。

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

列表，默认为空。模块声明、参数和策略映射见[模块总览](modules/index.md)。Surge、Loon、Quantumult X、Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: 节点组名
```

映射，默认为空。把模块里写的策略名对应到配置中的出站名。

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

布尔值，默认未设置。关闭时 HTTPS 原样转发，只处理明文 HTTP。该字段由宿主应用按 CA 信任状态写入。

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

字符串，默认为空。记录宿主已经验证的 CA 指纹，TLS 只用这张 CA 解密。该字段由宿主应用写入。

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

字符串，默认为空。模块需求按此语言判定，如 `zh-Hans`。

## <span class="concord-new-field">示例</span> {#example}

各字段示例见上。

## <span class="concord-new-field">limits</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

映射，默认为空，字段为 MITM 的资源上限。各平台缺省相同。

### <span class="concord-new-field">正数</span> {#limits-positive}

为正数的字段覆盖缺省值。

### <span class="concord-new-field">零或负数</span> {#limits-non-positive}

写零或负数则保持缺省。

### <span class="concord-new-field">脚本固定上限</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

总量上限 8 MiB。单值上限 4 MiB。

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

为手动运行保留至多 200 行。

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

至多跟随 20 次重定向。`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

```yaml
script-concurrency: 4
```

同时运行的脚本数上限，HTTP、任务与钩子脚本合计计数。默认 `4`。

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

正文处理上限（字节）。默认 `10 MiB`。

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

请求与响应正文合计的缓冲上限。默认 `80 MiB`。

#### <span class="concord-new-field">未写 body-buffer</span> {#body-buffer-unset}

上限为 `2 × script-concurrency × max-body-size`。且不小于 `max-body-size`。

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

脚本内存总量上限。默认 `480 MiB`。

#### <span class="concord-new-field">每个并发脚本</span> {#script-memory-per-script}

每个并发脚本的上限为总量除以 `script-concurrency`。

#### <span class="concord-new-field">未写 script-memory</span> {#script-memory-unset}

上限为 `12 × script-concurrency × max-body-size`。

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

保留的 HTTP 捕获记录数上限。默认 `2000`。

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

捕获正文字节上限。默认 `64 MiB`。

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

缓存的叶子证书数量上限。默认 `1024`。

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

并发解密 TLS 会话上限。默认 `0`（不限）。
