---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# MITM {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM 让 Concord 检查并改写经过代理的 HTTP/HTTPS 流量，覆盖请求与响应。

## `hostname` {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

列入 `hostname` 的 HTTPS 连接会终止 TLS 并参与后续改写。

## `http://api.example.com/` {#scope-http}

```text
http://api.example.com/
```

明文 HTTP 同样会被读取和改写。当设备不信任 CA 或关闭 TLS 解密时，HTTPS 连接按原样透传，此时只处理明文请求（见 [`decrypt-tls`](module-keys.md#decrypt-tls)）。

## `https://other.example.com/` {#scope-other}

```text
https://other.example.com/
```

未命中的连接不进行 TLS 解密，直接转发。

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

**响应头重写 → 响应体重写 → 响应脚本**

同一阶段中，每个后续步骤都基于前一步修改后的结果继续处理；各类规则行见[重写行](rewrite.md)和[脚本](script.md)。

## enable {#enable}

是否启用 MITM。布尔值，默认 `false`；设为 `true` 后才会加载并执行本节列出的能力。

在 iOS Packet Tunnel 宿主中，核心不运行 MITM，配置里的 `mitm` 段会被按关闭处理，脚本也不会运行。

- [hostname](hostname.md)
- [modules](module-keys.md)
- [limits](limits.md)

## url-rewrite {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

重写行列表，默认为空；可用于替换请求 URL、返回重定向或直接生成拒绝应答。字段语法见[重写行](url-rewrite.md#url-rewrite)。

## header-rewrite {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

重写行列表，默认为空；用于增加、删除或替换请求头与响应头。字段语法见[重写行](header-rewrite.md#header-rewrite)。

## body-rewrite {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

重写行列表，默认为空；使用正则替换或 jq 表达式修改请求正文与响应正文。字段语法见[重写行](body-rewrite.md#body-rewrite)。

## map-local {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

重写行列表，默认为空；命中的请求由本地数据直接应答，不再连接上游。字段语法见[重写行](map-local.md#map-local)。

## request-body-mock {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

重写行列表，默认为空；先用本地数据替换请求正文，再继续发往上游。参数与 `map-local` 相同，但不包含 `status-code`。字段语法见[重写行](request-body-mock.md#request-body-mock)。

## script {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

脚本行列表，默认为空，每行声明一个由 QuickJS 执行的脚本。脚本行写法和运行时接口见[脚本](script.md)。
