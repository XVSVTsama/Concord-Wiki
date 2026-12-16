# <span class="concord-new-title">http</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http}

`http` 下各键的值是列表，每项一条。

## mitm {#http-mitm}

每项写一个要解密的主机。不写端口时按 443：

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
```

| 写法 | 说明 |
|---|---|
| `*.example.com` | 不带端口按 443 |
| `*.example.com:*` | 全部端口 |
| `*.example.com:8443` | 只解密该端口 |

## force-http-engine {#http-force-http-engine}

每项写一个主机，写法同 Surge `[General]` 的
`force-http-engine-hosts`。命中的明文 HTTP 过 HTTP 引擎，
TLS 不解密：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

## url-rewrite {#http-url-rewrite}

别名 `rewrite` 与 `url-rewrite` 相同：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

每项写成 `<URL 正则> [<替换>] <类型>`，
三段都以空格分隔、本身不含空格。

| 类型 | 替换 | 说明 |
|---|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 可省，或写 `-` | 直接拒绝应答，五种应答形态不同 |
| `302`、`307` | 必填 | 重定向到替换给的目标 |
| `transparent`、`header` | 必填 | 以替换改写 URL 后转发 |

## header-rewrite {#http-header-rewrite}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

每项写成 `<URL 正则> <阶段>-<动作> <头名> [值]`，
阶段写 `request` 或 `response`。

| 动作 | 值 | 说明 |
|---|---|---|
| `add` | 行尾余下文本，可含空格 | 加一个头 |
| `del` | 不写 | 删该头 |
| `replace` | 行尾余下文本，可含空格 | 换该头的值 |
| `replace-regex` | `<正则> <替换>` | 对该头的值做正则替换；替换可含空格 |

## body-rewrite {#http-body-rewrite}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

每项写成 `<URL 正则> <阶段>-<动作> …`，
阶段写 `request` 或 `response`。

| 动作 | 参数 | 说明 |
|---|---|---|
| `replace-regex` | 正则与替换成对 | 对正文做正则替换；每对都不含空格 |
| `jq` | jq 表达式 | 对正文跑 jq，表达式取行尾余下文本 |
| `json-add` | 键路径与值成对 | 只写缺失或为 `null` 的路径 |
| `json-replace` | 键路径与值成对 | 只动既非 `null` 也非 `false` 的路径 |
| `json-del` | 键路径 | 只删既非 `null` 也非 `false` 的路径 |

键路径同 Loon：`data.ads[0].id`，可带 `$` 或 `$.` 前缀。
`json-add`、`json-replace` 写入的值：写成 JSON 时为该
JSON 值，不是 JSON 时为该字符串。

## mock {#http-mock}

每项是一个映射：

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `match` | URL 正则 | 必填 | 命中的请求 |
| `text` | 字符串 | 空 | 应答正文 |
| `base64` | 字符串 | — | 应答正文的 base64 |
| `status-code` | 整数 | `200` | 应答状态码 |
| `headers` | 映射 | 空 | 头名到值或值列表 |

- `text` 的缺省 `Content-Type` 为 `text/plain; charset=utf-8`；
  `base64` 的缺省 `Content-Type` 为 `application/octet-stream`。
  两者都给时正文为 `base64` 的内容；都不写时正文为空。
- `headers` 里有 `Content-Type` 时，最终 `Content-Type` 为其值。

## script {#http-script}

每项是一个映射，`name` 对应
[`script-providers`](cron.md#script-providers) 中同名项的脚本本体：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `name` | 字符串 | 必填 | 脚本名，也是 `script-providers` 的键 |
| `type` | `request` / `response` | 必填 | 阶段 |
| `match` | URL 正则 | 必填 | 命中的请求 |
| `require-body` | 布尔 | `false` | 写 `true` 时等完整正文 |
| `binary-mode` | 布尔 | `false` | 写 `true` 时正文按二进制交给脚本 |
| `max-size` | 整数 | `0` | 正文大小上限 |
| `timeout` | 数字（秒） | 不设 | 脚本超时 |
| `argument` | 字符串 | 空 | 传给脚本的参数 |
