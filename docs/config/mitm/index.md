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

## <span class="concord-new-field">`hostname`</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

写进 `hostname` 的 HTTPS 主机会被解密。

## <span class="concord-new-field">`http://api.example.com/`</span> {#scope-http}

```text
http://api.example.com/
```

明文 HTTP 也会处理。CA 不受信任时，HTTPS 原样转发，只处理明文 HTTP（见 [`decrypt-tls`](module-keys.md#decrypt-tls)）。

## <span class="concord-new-field">`https://other.example.com/`</span> {#scope-other}

```text
https://other.example.com/
```

其他连接原样转发，不解密。

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

**响应头重写 → 响应体重写 → 响应脚本**

后面的步骤看到前面已经改过的内容。各行类型见[重写行](rewrite.md)与[脚本](script.md)。

## enable {#enable}

开启 MITM 的开关。布尔值，可选 `true/false`，默认 `false`。

- [hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2](hostname.md)
- [modules / module-policy / decrypt-tls / ca-fingerprint / module-language](module-keys.md)
- [limits](limits.md)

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

## <span class="concord-new-field">示例</span> {#example}

各字段示例见上。
