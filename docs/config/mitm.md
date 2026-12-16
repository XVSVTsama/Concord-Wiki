# MITM

`mitm` 段开启 HTTPS 拦截：对 `hostname` 命中的主机解密 TLS，读取 HTTP 请求与响应，
按 URL、请求头、请求体、响应头、响应体的顺序执行重写、Map Local 与 QuickJS 脚本。
明文 HTTP 请求同样进入这条处理链。未命中的连接原样转发，不解密。

解密需要设备信任 Concord 的 CA。CA 不受信任时 HTTPS 原样转发，只处理明文 HTTP
（见下文 `decrypt-tls`）。伪造的叶子证书有效期 45 天，提前 1 小时生效，
满 15 天后重新签发；生成的 CA 有效期 10 年。

```yaml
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

各列表的每一项是一行规则，空行与 `#` 开头的行忽略。读不懂的行跳过并在加载报告中
以 `mitm_line` 警告指出行号与原因，其余行照常生效；整个 `mitm` 段读不懂时 MITM 关闭。

## 字段

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `enable` | bool | `false` | 开启 MITM |
| `hostname` | list[string] | 空 | 解密的主机列表，语法见下 |
| `hostname-disabled` | list[string] | 空 | 从合并后的 `hostname` 中按原文（排除标记与端口一并计）取出的条目；只覆盖它的条目不受影响 |
| `skip-server-cert-verify` | bool | `false` | 不校验上游服务器证书 |
| `skip-server-cert-verify-hostname` | list[string] | 空 | `skip-server-cert-verify` 关闭时，单独免校验的主机列表，语法同 `hostname` |
| `client-source-address` | list[string] | 空 | 只为这些来源地址或 CIDR 的客户端解密，`-` 前缀为排除；空为全部客户端 |
| `auto-quic-block` | bool | `true` | 拦截命中主机的 QUIC，迫使客户端回退到可解密的 TCP/TLS |
| `url-rewrite` | list[string] | 空 | URL 重写行，见下 |
| `header-rewrite` | list[string] | 空 | 请求头/响应头重写行，见下 |
| `body-rewrite` | list[string] | 空 | 请求体/响应体重写行，见下 |
| `map-local` | list[string] | 空 | 以本地数据直接应答请求的行，见下 |
| `request-body-mock` | list[string] | 空 | 以本地数据替换请求体的行，参数同 `map-local` 但不带 `status-code` |
| `script` | list[string] | 空 | QuickJS 脚本行，见下 |
| `decrypt-tls` | bool | 未设置 | 关闭时 HTTPS 原样转发、只处理明文 HTTP；通常由宿主应用按 CA 信任状态写入 |
| `ca-fingerprint` | string | 空 | 宿主已验证的 CA 指纹，TLS 只用这张 CA 解密；通常由宿主应用写入 |
| `h2` | bool | `false` | 对客户端提供 HTTP/2；对服务器始终提供 |
| `limits` | object | 空 | 资源上限，见下 |
| `modules` | list[object] | 空 | 生效的模块列表，见下 |
| `module-policy` | map[string]string | 空 | 模块策略名到配置出站名的映射 |
| `module-language` | string | 空 | 模块需求判定读取的语言，如 `zh-Hans` |

### hostname 语法

每行是逗号分隔的主机条目，条目为通配模式（`*`、`?`），不区分大小写：

- `-` 前缀表示排除，如 `-ads.example.com`；
- `:端口` 后缀把条目限定到该端口，如 `api.example.com:8443`，IPv6 地址用方括号；
- `<ip-address>`、`<ipv4-address>`、`<ipv6-address>` 表示以 IP 地址直连、无 SNI 名称的服务器；
- `<simple-hostname>` 表示不带点的名称；
- 令牌条目不带端口，同样可用 `-` 排除。

`client-source-address` 每行是逗号分隔的地址或 CIDR，`-` 前缀排除。
在 TUN 下本机应用的来源是 TUN 地址，只列其他客户端的列表不会解密本机流量。

## 重写行

行内以空格分字段，双引号括起的片段是一个字段。URL 模式与各正则均为正则表达式。
请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、请求体重写、请求脚本，
每步匹配上一步留下的 URL 与请求头；响应依次经过响应头重写、响应体重写、响应脚本。

`header-rewrite`、`body-rewrite`、`map-local` 与 HTTP 脚本可在 URL 后带头部条件
`request-head <正则>`，响应类规则还可带 `response-head <正则>`。条件匹配整个头部文本：
请求行或状态行在前，其后每行一个 `Name: value`，行尾为 CRLF。
各阶段的规则在阶段开始时选定，阶段内的重写不改变条件所见内容。

### url-rewrite

```text
<URL 正则> <替换 URL> [header|302|307]
<URL 正则> [替换 URL] <reject 类动作>
<URL 正则> <头部正则> url-and-header <动作> [替换 URL]
```

- `header`（缺省动作）：改写请求 URL 后继续发送；
- `302`、`307`：以该状态码重定向到替换 URL；
- `reject`：拒绝请求；`reject-200` 以 200 空响应应答；`reject-img`（或 `reject-tinygif`）
  应答 1×1 GIF；`reject-dict` 应答 `{}`；`reject-array` 应答 `[]`；
- `url-and-header` 形式在 URL 命中后再以头部正则匹配请求头，两者都命中才执行。

### header-rewrite

```text
[http-request|http-response] <URL 正则> [request-head <正则>] [response-head <正则>] <动作> …
```

缺省为 `http-request`。动作：

| 动作 | 形式 | 说明 |
| --- | --- | --- |
| `header-add` | `header-add <名> <值>` | 添加头部 |
| `header-replace` | `header-replace <名> <值>` | 替换头部值 |
| `header-del` | `header-del <名>` | 删除头部 |
| `header-replace-regex` | `header-replace-regex <名> <正则> <替换>` | 对头部值做正则替换 |
| `header-text-replace` | `header-text-replace <正则> <替换>` | 对整个头部文本做正则替换，可改方法、路径、状态与头部；请求目标主机、`Content-Length`、`Transfer-Encoding` 不可改，替换结果不是合法头部时保持原样 |

`Content-Length` 与 `Transfer-Encoding` 不能用单头部动作重写。

### body-rewrite

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

正则形式按多行匹配，成对给出模式与替换。jq 形式以 jq 表达式变换 JSON 正文；
表达式超时（5 秒）或输出嵌套达 128 层时正文原样通过。

### map-local 与 request-body-mock

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

| `data-type` | `data` 含义 | 缺省 `Content-Type` |
| --- | --- | --- |
| `text` | 文本正文 | `text/plain; charset=utf-8` |
| `json` | 文本正文 | `application/json` |
| `base64` | base64 编码的正文 | `application/octet-stream` |
| `tiny-gif` | 1×1 GIF，`data` 不用 | `image/gif` |
| `file`（缺省） | 资源目录中的文件名 | 按扩展名推断，未知为 `application/octet-stream` |

`status-code` 缺省 200。`header` 给出应答头部：含 `:` 时以 `|` 分隔多条
`Name: value`，否则按 base64 解码后以换行分隔；头部未给出 `Content-Type` 时用上表缺省值。

`request-body-mock` 取相同参数但不带 `status-code`：第一条命中的行把其数据作为请求体
发往上游（原本无请求体的请求也一样），`header` 覆盖到请求头上，
其后的请求体重写与请求脚本看到的是替换后的正文。

## 脚本

脚本由 QuickJS 执行。每行形式为 `名称 = 参数,参数,…`，参数为 `key=value`：

| 参数 | 说明 |
| --- | --- |
| `type` | 脚本类型，见下表；缺省 `generic` |
| `script-path` | 脚本路径，相对资源目录（主目录下 `mitm/resources/`），或远程 URL（由模块资源机制抓取保存） |
| `pattern` | HTTP 类脚本的 URL 正则，必填 |
| `request-head` / `response-head` | 头部条件正则；`response-head` 只用于 `http-response` |
| `requires-body` | 脚本需要完整正文 |
| `binary-body-mode` | 正文以字节形式交给脚本 |
| `full-header-mode` | 头部以 `{field, value}` 条目形式交给脚本 |
| `max-size` | 脚本可读正文上限（字节）；`-1` 为取满 `limits.body-buffer`；未写时为 `limits.max-body-size` |
| `cronexp` | `cron` 类的 cron 表达式，必填 |
| `event-name` | `event` 类的事件名，必填 |
| `timeout` | 超时秒数；HTTP 类缺省 5 秒、上限 60 秒，任务类上限 3600 秒 |
| `argument` / `argument-json` | 传给脚本的参数，字符串或 JSON |

| `type` | 触发时机 |
| --- | --- |
| `http-request` | 请求发出前，`pattern` 命中时 |
| `http-response` | 响应返回后，`pattern` 命中时 |
| `rule` | 规则 `SCRIPT,<名称>,<策略>` 引用时，脚本以 `$done({matched})` 回答是否命中 |
| `dns` | `hosts` 条目以脚本名引用该域名时，回答该域名的解析 |
| `cron` | 按 `cronexp` 定时运行 |
| `event` | 事件发生时：`network-changed`、`engine-started`、`profile-reloaded` |
| `generic` | 由宿主手动运行 |

第一条 URL 与头部条件都命中的 HTTP 脚本运行，条件不合的让给下一条。
正文超过脚本上限时正文原样通过、脚本不运行。脚本在配置读取时编译，
编译不过的脚本在当时即被拒绝；顶层 `return` 的脚本按函数体运行。

## 模块

Concord 直接读取四种模块格式：Surge `.sgmodule`、Loon 插件、Quantumult X 片段、
Stash `.stoverride`。模块经 `mitm.modules` 列入配置后生效：

```yaml
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        key: value
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
      enabled: true
  module-policy:
    Proxy: 节点组名
```

| `modules` 条目字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 空 | 模块名，模块间唯一；重名模块不生效 |
| `path` | string | 无 | 模块文件路径，相对主目录下的 `mitm/` 目录 |
| `text` | string | 无 | 模块全文；与 `path` 二选一，两者都给时以 `text` 为准 |
| `arguments` | map | 空 | 模块参数 |
| `attachments` | map[string]string | 空 | 模块引用的相对路径到资源目录中文件的映射 |
| `enabled` | bool | `true` | 关闭时模块只被读取以保留其文件，不生效、不抓取远程文件 |

模块的规则排在配置自身规则之前（按模块顺序），模块的规则集成为规则提供者，
模块的 DNS 与 hosts 条目改写配置的对应项，模块的 MITM 行跟在配置自身行之后，
模块的 `%INSERT%` 主机名排在主机列表前部。`module-policy` 把模块的策略名映射到配置出站；
未映射的名字按同名出站取，找不到出站的模块规则被略去。
读不懂的模块不生效，配置照常加载。

模块引用的远程文件（脚本、Map Local 文件、jq 文件等）经核心在后台抓取，
保存在 `mitm/resources/` 下以内容命名的文件中；文件未就绪的行在就绪后生效，
抓取失败保留先前保存的文件。至多四个模块同时抓取，MITM 关闭时不抓取，
也没有定时重抓。

## limits

`limits` 中为正数的字段覆盖缺省值，零或负数保持缺省。各平台缺省相同。

| 字段 | 缺省 | 说明 |
| --- | --- | --- |
| `script-concurrency` | `4` | 引擎级脚本并发，HTTP、任务与钩子脚本共享 |
| `max-body-size` | `10 MiB` | 正文处理上限（字节）；超限响应原样通过，模块行自带 `max-size` 时除外 |
| `body-buffer` | `80 MiB` | 请求/响应正文共享缓冲池 |
| `script-memory` | `480 MiB` | QuickJS 堆总量；单槽上限为其除以 `script-concurrency` |
| `capture-entries` | `2000` | 保留的 HTTP 捕获记录数上限 |
| `capture-bytes` | `64 MiB` | 捕获正文字节上限 |
| `certificate-cache` | `1024` | 伪造叶子证书 LRU 容量 |
| `max-sessions` | `0`（不限） | 并发解密 TLS 会话上限；超限连接原样转发 |

固定的脚本限额：`$persistentStore` 总量 8 MiB、单值 4 MiB；
`console.log` 为手动运行保留至多 200 行。`$httpClient` 至多跟随 20 次重定向，
`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。
