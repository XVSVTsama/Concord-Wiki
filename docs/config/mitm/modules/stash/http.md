# <span class="concord-new-title">HTTP 引擎</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http}

`http` 下各键的值是列表，每项一条。

## <span class="concord-new-field">mitm</span> {#http-mitm}

每项写一个要解密的主机。不写端口时按 443：

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

类型：列表，每项一个主机字符串，可带 `*` 通配。省略时：无主机并入解密列表。

### <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

不带端口按 443。

### <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

全部端口。

### <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

只解密该端口。

### <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

`-` 前缀为排除条目，该主机不解密。

条目并入配置的 MITM `hostname` 列表。命中的 HTTPS 解密后
交 HTTP 引擎处理，下面的重写、`mock` 与 `script` 对其
请求与响应生效；明文 HTTP 不依赖此列表。

## <span class="concord-new-field">force-http-engine</span> {#http-force-http-engine}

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

## <span class="concord-new-field">url-rewrite</span> {#http-url-rewrite}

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

拒绝与重定向直接应答，后续阶段不再执行；`transparent` /
`header` 改写后，`mock` 按新 URL 判定命中。

### <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

替换可省，或写 `-`。以 404 空响应应答，不发往上游。

### <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

替换可省，或写 `-`。以 200 空响应应答。

### <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

替换可省，或写 `-`。以 200 应答 1×1 GIF。

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

替换可省，或写 `-`。以 200 应答 `{}`。

### <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

替换可省，或写 `-`。以 200 应答 `[]`。

### <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

替换必填。以 302 重定向，`Location` 为替换给出的目标，空正文。

### <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

替换必填。以 307 重定向，`Location` 为替换给出的目标，空正文。

### <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

替换必填。以替换改写 URL 后转发，不通知客户端。

### <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

替换必填。以替换改写 URL 后转发，不通知客户端。

## <span class="concord-new-field">header-rewrite</span> {#http-header-rewrite}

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

### <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

值是行尾余下文本，可含空格。追加一个头，已有同名头时并存。

### <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

不写值。删该头的全部值。

### <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

值是行尾余下文本，可含空格。把该头的全部值换成这一个。

### <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

值是 `<正则> <替换>`。对该头的每个值做正则替换，全部命中都换；替换可含空格、可引用捕获组。

## <span class="concord-new-field">body-rewrite</span> {#http-body-rewrite}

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

键路径同 Loon：`data.ads[0].id`，可带 `$` 或 `$.` 前缀。
`json-add`、`json-replace` 写入的值：写成 JSON 时为该
JSON 值，不是 JSON 时为该字符串。

### <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

参数是正则与替换成对，可多对。对正文做正则替换，逐对执行、后一对看到前一对的结果；每对都不含空格，替换可引用捕获组。

### <span class="concord-new-title">jq</span> {#body-rewrite-jq}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

参数是 jq 表达式，取行尾余下文本，可含空格。对正文跑 jq。

### <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

参数是键路径与值成对。只写缺失或为 `null` 的路径。

### <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-replace data.ad false
```

参数是键路径与值成对。只动既非 `null` 也非 `false` 的路径。

### <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads
```

参数是键路径。只删既非 `null` 也非 `false` 的路径。

## <span class="concord-new-field">mock</span> {#http-mock}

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

### <span class="concord-new-field">match</span> {#mock-match}

类型：URL 正则，必填。

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` 决定该项应答哪些请求：正则对完整 URL 做搜索
匹配，区分大小写。它与同项的 `text` / `base64`、
`status-code`、`headers` 一起构成一条静态应答。

### <span class="concord-new-field">text</span> {#mock-text}

类型：字符串。省略时：正文为空（同项给了 `base64` 时以 `base64` 为准）。

```yaml
      text: '{"ok":true}'
```

`text` 是应答正文的文本形式，缺省 `Content-Type` 为
`text/plain; charset=utf-8`；`headers` 里写了
`Content-Type` 时以其值为准。

### <span class="concord-new-field">base64</span> {#mock-base64}

类型：字符串，base64 编码。省略时：正文取同项的 `text`。

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` 是应答正文的 base64 形式，解码后应答，缺省
`Content-Type` 为 `application/octet-stream`。
`text` 与 `base64` 都给时正文为 `base64` 的内容；
都不写时正文为空。

### <span class="concord-new-field">status-code</span> {#mock-status-code}

类型：整数。省略时：`200`。

```yaml
      status-code: 201
```

`status-code` 是应答的状态码，与正文来源
（`text` / `base64`）相互独立。

### <span class="concord-new-field">headers</span> {#mock-headers}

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

## <span class="concord-new-field">script</span> {#http-script}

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

### <span class="concord-new-field">name</span> {#script-name}

类型：字符串，必填。

```yaml
      name: clean
```

`name` 是脚本名，也是 `script-providers` 的键：该项运行的
脚本本体取同名项的 `url`、`path` 或 `payload`。
同一 `name` 可出现在多个 `script` 项中，分别挂在不同的
`match` 与 `type` 上。

### <span class="concord-new-field">type</span> {#script-type}

取值：`request`、`response`，必填。

```yaml
      type: response
```

同一阶段内 `match` 命中的第一条运行，其余不运行。

#### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` 在请求发出前运行。

#### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` 在响应返回后、交给客户端前运行。

### <span class="concord-new-field">match</span> {#script-match}

类型：URL 正则，必填。

```yaml
      match: ^https://api\.example\.com/
```

`match` 决定该项挂在哪些请求上：正则对完整 URL 做搜索
匹配，区分大小写。`type: response` 时匹配的仍是原请求的
URL。

### <span class="concord-new-field">require-body</span> {#script-require-body}

类型：布尔。省略时：`false`。

```yaml
      require-body: true
```

`true` 时等完整正文到达再运行，正文在 `$request.body`
或 `$response.body`；`false` 时头部到达即运行，
`body` 不出现。它与 `binary-mode`、`max-size` 同属正文
读取一侧：后两者只在读正文时起作用。

### <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

类型：布尔。省略时：`false`。

```yaml
      binary-mode: true
```

`binary-mode` 决定 `body` 的形式：`false` 时是字符串，
`true` 时是 `ArrayBuffer`。与 `require-body: true`
同用时，脚本读到的正文取此形式。

### <span class="concord-new-field">max-size</span> {#script-max-size}

类型：整数（字节）。省略或写 `0` 时：上限为配置的 `limits.max-body-size`。

```yaml
      max-size: 1048576
```

`max-size` 是脚本可读正文的上限，在
`require-body: true` 时起作用：写正数以该值为上限
（不超过 `limits.body-buffer`），写 `-1` 取满
`limits.body-buffer`。

### <span class="concord-new-field">timeout</span> {#script-timeout}

类型：数字（秒），可带小数。省略时：脚本默认超时 `5` 秒。

```yaml
      timeout: 10
```

`timeout` 是单次运行的超时秒数，HTTP 类脚本上限
`60` 秒，写得更大按 `60` 秒计；运行前的等待时间计入
超时。定时脚本的上限不同，见
[`cron` 的 `timeout`](cron.md#cron-timeout)。

### <span class="concord-new-field">argument</span> {#script-argument}

类型：字符串。省略时：空。

```yaml
      argument: "region=${args.region}"
```

`argument` 是传给脚本的参数，脚本以 `$argument` 读取。
含 `${args.<名>}` 时先按
[填充规则](arguments.md#args-fill) 替换，如上例最终为
`region=` 加选定的 `region` 值。
