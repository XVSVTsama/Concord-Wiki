# <span class="concord-new-title">HTTP 引擎</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http}

`http` 下各键的值是列表，每项一条。各键如下：

| 名称 | 每项 | 说明 |
|---|---|---|
| `mitm` | 主机 | 要解密的主机 |
| `force-http-engine` | 主机 | 明文 HTTP 过 HTTP 引擎的主机 |
| `url-rewrite`（别名 `rewrite`） | 字符串 | URL 重写、重定向与拒绝 |
| `header-rewrite` | 字符串 | 头部重写 |
| `body-rewrite` | 字符串 | 正文重写 |
| `mock` | 映射 | 静态应答 |
| `script` | 映射 | 请求/响应脚本 |

## <span class="concord-new-field">解密主机（mitm）</span> {#http-mitm}

每项写一个要解密的主机。不写端口时按 443：

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

类型：列表，每项一个主机字符串，可带 `*` 通配。省略时：无主机并入解密列表。

`*.example.com`：不带端口按 443。

`*.example.com:*`：全部端口。

`*.example.com:8443`：只解密该端口。

`-ads.example.com`：`-` 前缀为排除条目，该主机不解密。

条目并入配置的 MITM `hostname` 列表。命中的 HTTPS 解密后
交 HTTP 引擎处理，下面的重写、`mock` 与 `script` 对其
请求与响应生效；明文 HTTP 不依赖此列表。

## <span class="concord-new-field">强制进入 HTTP 引擎的主机（force-http-engine）</span> {#http-force-http-engine}

每项写一个主机，写法同 Surge `[General]` 的
`force-http-engine-hosts`。命中的明文 HTTP 过 HTTP 引擎，
TLS 不解密：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

类型：列表，每项一个主机字符串，可带端口与 `*` 通配。省略时：无主机并入该列表。

它与 `mitm` 的分工在协议一侧：`mitm` 决定哪些 HTTPS
解密，`force-http-engine` 决定哪些明文 HTTP 连接进入
HTTP 引擎，使重写与脚本对其生效。

## <span class="concord-new-field">URL 重写（url-rewrite）</span> {#http-url-rewrite}

别名 `rewrite` 与 `url-rewrite` 相同，两键的条目同属一个
列表语义：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

类型：列表，每项一个字符串。省略时：无 URL 重写条目。

每项写成 `<URL 正则> [<替换>] <类型>`，
三段都以空格分隔、本身不含空格。正则对完整 URL 做搜索
匹配；只执行第一条命中的项。替换只替换命中的那一段，
未命中的前后部分保留，并可引用捕获组，如上例 `$1`。

| 类型 | 替换 | 说明 |
|---|---|---|
| `reject` | 可省，或写 `-` | 以 404 空响应应答，不发往上游 |
| `reject-200` | 可省，或写 `-` | 以 200 空响应应答 |
| `reject-img` | 可省，或写 `-` | 以 200 应答 1×1 GIF |
| `reject-dict` | 可省，或写 `-` | 以 200 应答 `{}` |
| `reject-array` | 可省，或写 `-` | 以 200 应答 `[]` |
| `302`、`307` | 必填 | 以该状态码重定向，`Location` 为替换给出的目标，空正文 |
| `transparent`、`header` | 必填 | 以替换改写 URL 后转发，不通知客户端 |

拒绝与重定向直接应答，后续阶段不再执行；`transparent` /
`header` 改写后，`mock` 按新 URL 判定命中。

## <span class="concord-new-field">头部重写（header-rewrite）</span> {#http-header-rewrite}

类型：列表，每项一个字符串。省略时：无头部重写条目。

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

每项写成 `<URL 正则> <阶段>-<动作> <头名> [值]`，
阶段写 `request` 或 `response`，决定改请求头还是响应头。
命中的项全部按列表顺序执行，后面的项看到前面改过的头部；
头名匹配不区分大小写。

| 动作 | 值 | 说明 |
|---|---|---|
| `add` | 行尾余下文本，可含空格 | 追加一个头，已有同名头时并存 |
| `del` | 不写 | 删该头的全部值 |
| `replace` | 行尾余下文本，可含空格 | 把该头的全部值换成这一个 |
| `replace-regex` | `<正则> <替换>` | 对该头的每个值做正则替换，全部命中都换；替换可含空格、可引用捕获组 |

## <span class="concord-new-field">正文重写（body-rewrite）</span> {#http-body-rewrite}

类型：列表，每项一个字符串。省略时：无正文重写条目。

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

每项写成 `<URL 正则> <阶段>-<动作> …`，
阶段写 `request` 或 `response`。命中的项全部按列表顺序
执行，后面的项看到前面改过的正文。

| 动作 | 参数 | 说明 |
|---|---|---|
| `replace-regex` | 正则与替换成对，可多对 | 对正文做正则替换，逐对执行、后一对看到前一对的结果；每对都不含空格，替换可引用捕获组 |
| `jq` | jq 表达式 | 对正文跑 jq，表达式取行尾余下文本，可含空格 |
| `json-add` | 键路径与值成对 | 只写缺失或为 `null` 的路径 |
| `json-replace` | 键路径与值成对 | 只动既非 `null` 也非 `false` 的路径 |
| `json-del` | 键路径 | 只删既非 `null` 也非 `false` 的路径 |

键路径同 Loon：`data.ads[0].id`，可带 `$` 或 `$.` 前缀。
`json-add`、`json-replace` 写入的值：写成 JSON 时为该
JSON 值，不是 JSON 时为该字符串。

## <span class="concord-new-field">静态应答（mock）</span> {#http-mock}

每项是一个映射，给命中的请求一个静态应答，请求不发往上游；
只执行第一条命中的项：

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

### <span class="concord-new-field">匹配的请求（match）</span> {#mock-match}

类型：URL 正则，必填。

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` 决定该项应答哪些请求：正则对完整 URL 做搜索
匹配，区分大小写。它与同项的 `text` / `base64`、
`status-code`、`headers` 一起构成一条静态应答。

### <span class="concord-new-field">应答正文文本（text）</span> {#mock-text}

类型：字符串。省略时：正文为空（同项给了 `base64` 时以 `base64` 为准）。

```yaml
      text: '{"ok":true}'
```

`text` 是应答正文的文本形式，缺省 `Content-Type` 为
`text/plain; charset=utf-8`；`headers` 里写了
`Content-Type` 时以其值为准。

### <span class="concord-new-field">base64 编码的应答正文（base64）</span> {#mock-base64}

类型：字符串，base64 编码。省略时：正文取同项的 `text`。

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` 是应答正文的 base64 形式，解码后应答，缺省
`Content-Type` 为 `application/octet-stream`。
`text` 与 `base64` 都给时正文为 `base64` 的内容；
都不写时正文为空。

### <span class="concord-new-field">应答状态码（status-code）</span> {#mock-status-code}

类型：整数。省略时：`200`。

```yaml
      status-code: 201
```

`status-code` 是应答的状态码，与正文来源
（`text` / `base64`）相互独立。

### <span class="concord-new-field">应答头部（headers）</span> {#mock-headers}

类型：映射，头名到值或值列表。省略时：只有缺省 `Content-Type`。

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

`headers` 给出应答头部：值写列表时同名头出现多条，
全部保留。含 `Content-Type` 时最终 `Content-Type`
为其值，取代 `text` / `base64` 的缺省值。

## <span class="concord-new-field">请求/响应脚本（script）</span> {#http-script}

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
| `max-size` | 整数 | `0` | 正文大小上限（字节） |
| `timeout` | 数字（秒） | 脚本默认 `5` | 脚本超时 |
| `argument` | 字符串 | 空 | 传给脚本的参数 |

### <span class="concord-new-field">脚本名（name）</span> {#script-name}

类型：字符串，必填。

```yaml
      name: clean
```

`name` 是脚本名，也是 `script-providers` 的键：该项运行的
脚本本体取同名项的 `url`、`path` 或 `payload`。
同一 `name` 可出现在多个 `script` 项中，分别挂在不同的
`match` 与 `type` 上。

### <span class="concord-new-field">脚本阶段（type）</span> {#script-type}

取值：`request`、`response`，必填。

```yaml
      type: response
```

`type` 决定脚本运行的阶段：`request` 在请求发出前，
`response` 在响应返回后、交给客户端前。同一阶段内
`match` 命中的第一条运行，其余不运行。

### <span class="concord-new-field">匹配的请求（match）</span> {#script-match}

类型：URL 正则，必填。

```yaml
      match: ^https://api\.example\.com/
```

`match` 决定该项挂在哪些请求上：正则对完整 URL 做搜索
匹配，区分大小写。`type: response` 时匹配的仍是原请求的
URL。

### <span class="concord-new-field">等待完整正文（require-body）</span> {#script-require-body}

类型：布尔。省略时：`false`。

```yaml
      require-body: true
```

`true` 时等完整正文到达再运行，正文在 `$request.body`
或 `$response.body`；`false` 时头部到达即运行，
`body` 不出现。它与 `binary-mode`、`max-size` 同属正文
读取一侧：后两者只在读正文时起作用。

### <span class="concord-new-field">二进制正文模式（binary-mode）</span> {#script-binary-mode}

类型：布尔。省略时：`false`。

```yaml
      binary-mode: true
```

`binary-mode` 决定 `body` 的形式：`false` 时是字符串，
`true` 时是 `ArrayBuffer`。与 `require-body: true`
同用时，脚本读到的正文取此形式。

### <span class="concord-new-field">正文大小上限（max-size）</span> {#script-max-size}

类型：整数（字节）。省略或写 `0` 时：上限为配置的 `limits.max-body-size`。

```yaml
      max-size: 1048576
```

`max-size` 是脚本可读正文的上限，在
`require-body: true` 时起作用：写正数以该值为上限
（不超过 `limits.body-buffer`），写 `-1` 取满
`limits.body-buffer`。

### <span class="concord-new-field">超时（timeout）</span> {#script-timeout}

类型：数字（秒），可带小数。省略时：脚本默认超时 `5` 秒。

```yaml
      timeout: 10
```

`timeout` 是单次运行的超时秒数，HTTP 类脚本上限
`60` 秒，写得更大按 `60` 秒计；运行前的等待时间计入
超时。定时脚本的上限不同，见
[`cron` 的 `timeout`](cron.md#cron-timeout)。

### <span class="concord-new-field">脚本参数（argument）</span> {#script-argument}

类型：字符串。省略时：空。

```yaml
      argument: "region=${args.region}"
```

`argument` 是传给脚本的参数，脚本以 `$argument` 读取。
含 `${args.<名>}` 时先按
[填充规则](arguments.md#args-fill) 替换，如上例最终为
`region=` 加选定的 `region` 值。
