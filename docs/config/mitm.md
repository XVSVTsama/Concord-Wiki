# MITM

`mitm` 开启 HTTPS 拦截。`hostname` 命中的主机解密 TLS，读取 HTTP 请求与响应。
明文 HTTP 同样处理。未命中的连接原样转发，不解密。
各阶段的先后见下文「重写行」。

解密需要设备信任 Concord 的 CA。CA 不受信任时 HTTPS 原样转发，只处理明文 HTTP
（见下文 `decrypt-tls`）。伪造的叶子证书有效期 45 天，提前 1 小时生效，
满 15 天后重新签发。生成的 CA 有效期 10 年。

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

## 字段

### enable

开启 MITM，默认关闭。

可选值 `true/false`，默认 `false`

### hostname

解密的主机列表，默认为空。语法见下文。

### hostname-disabled

从合并后的 `hostname` 中取出的条目，按原文匹配，排除标记与端口一并计。
只覆盖它的条目不受影响。默认为空。

```{.yaml linenums="1"}
mitm:
  hostname-disabled: []
```

### skip-server-cert-verify

不校验上游服务器证书，默认关闭。

可选值 `true/false`，默认 `false`

### skip-server-cert-verify-hostname

`skip-server-cert-verify` 关闭时，单独免校验的主机列表。语法同 `hostname`，默认为空。

```{.yaml linenums="1"}
mitm:
  skip-server-cert-verify-hostname: []
```

### client-source-address

只为这些来源地址或 CIDR 的客户端解密，`-` 前缀为排除。空为全部客户端。

```{.yaml linenums="1"}
mitm:
  client-source-address: []
```

### auto-quic-block

默认开启。TLS 可解密且来源符合 `client-source-address` 时，
丢弃发往 `hostname` 命中主机与端口的新 UDP 流，不检查载荷是否为 QUIC，
迫使客户端回退到可解密的 TCP/TLS。无端口的 `hostname` 条目只覆盖 80 与 443 端口。

```{.yaml linenums="1"}
mitm:
  auto-quic-block: true
```

### url-rewrite

URL 重写行，默认为空。见下文。

### header-rewrite

请求头/响应头重写行，默认为空。见下文。

### body-rewrite

请求体/响应体重写行，默认为空。见下文。

### map-local

以本地数据直接应答请求的行，默认为空。见下文。

### request-body-mock

以本地数据替换请求体的行，参数同 `map-local`，但不带 `status-code`。默认为空。

```{.yaml linenums="1"}
mitm:
  request-body-mock: []
```

### script

QuickJS 脚本行，默认为空。见下文。

### decrypt-tls

关闭时 HTTPS 原样转发，只处理明文 HTTP。默认未设置，
通常由宿主应用按 CA 信任状态写入。

```{.yaml linenums="1"}
mitm:
  # decrypt-tls: false
```

### ca-fingerprint

宿主已验证的 CA 指纹，TLS 只用这张 CA 解密。默认为空，通常由宿主应用写入。

```{.yaml linenums="1"}
mitm:
  ca-fingerprint: ""
```

### h2

对客户端提供 HTTP/2，默认关闭。对服务器始终提供。

可选值 `true/false`，默认 `false`

### limits

资源上限，默认为空。见下文。

### modules

生效的模块列表，默认为空。见下文。

### module-policy

模块策略名到配置出站名的映射，默认为空。见下文模块示例。

### module-language

模块需求判定读取的语言，默认为空。

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

### hostname 语法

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

## 重写行

行内以空格分字段，双引号括起的片段是一个字段。URL 模式与各正则均为正则表达式。

请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、请求体重写、请求脚本。
响应依次经过响应头重写、响应体重写、响应脚本。

`header-rewrite`、`body-rewrite`、`map-local` 与 HTTP 脚本可在 URL 后带头部条件
`request-head <正则>`，响应类规则还可带 `response-head <正则>`。
条件匹配整个头部文本：请求行或状态行在前，其后每行一个 `Name: value`，行尾为 CRLF。
各阶段的规则在阶段开始时选定，阶段内的重写不改变条件所见内容。

### url-rewrite

```text
<URL 正则> <替换 URL> [header|302|307]
<URL 正则> [替换 URL] <reject 类动作>
<URL 正则> <reject 类动作> _
<URL 正则> url <动作> [替换 URL]
<URL 正则> <头部正则> url-and-header <动作> [替换 URL]
```

`header`、`302`、`307` 必须给出替换 URL。reject 类动作不需要替换 URL，
写 `_` 占位也可以。替换 URL 可引用捕获组：`$1`、`${name}`、`$&`（整个命中）、
`$$`（字面 `$`）。

- ***`header`*** 缺省动作，改写请求 URL 后继续发送
- ***`302`***、***`307`*** 以该状态码重定向到替换 URL
- ***`reject`*** 拒绝请求
- ***`reject-200`*** 以 200 空响应应答
- ***`reject-img`***（或 `reject-tinygif`）应答 1×1 GIF
- ***`reject-dict`*** 应答 `{}`
- ***`reject-array`*** 应答 `[]`
- ***`url-and-header`*** URL 命中后再以头部正则匹配请求头，两者都命中才执行

### header-rewrite

```text
[http-request|http-response] <URL 正则> [request-head <正则>] [response-head <正则>] <动作> …
```

缺省为 `http-request`。动作：

- ***`header-add <名> <值>`*** 添加头部
- ***`header-replace <名> <值>`*** 替换头部值
- ***`header-del <名>`*** 删除头部
- ***`header-replace-regex <名> <正则> <替换>`*** 对头部值做正则替换
- ***`header-text-replace <正则> <替换>`*** 对整个头部文本做正则替换，
  可改方法、路径、状态与头部。请求目标主机、`Content-Length`、`Transfer-Encoding`
  不可改。替换结果不是合法头部时保持原样

`Content-Length` 与 `Transfer-Encoding` 不能用单头部动作重写。
`header-add` 与 `header-replace` 的值取行尾余下全部文本，可含空格。
动作名与 `http-request`/`http-response` 不区分大小写。

### body-rewrite

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

正则形式按多行匹配，成对给出模式与替换。jq 形式以 jq 表达式变换 JSON 正文。
表达式超时（5 秒）或输出嵌套达 128 层时，正文原样通过。

### map-local 与 request-body-mock

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

`data-type` 可选值 `text/json/base64/tiny-gif/file`：

- ***`text`*** 文本正文，缺省 `Content-Type` 为 `text/plain; charset=utf-8`
- ***`json`*** 文本正文，缺省 `Content-Type` 为 `application/json`
- ***`base64`*** base64 编码的正文，缺省 `Content-Type` 为 `application/octet-stream`
- ***`tiny-gif`*** 1×1 GIF，`data` 不用，缺省 `Content-Type` 为 `image/gif`
- ***`file`*** 缺省值，资源目录中的文件名。`Content-Type` 按扩展名推断，
  未知为 `application/octet-stream`

不写 `data-type` 时按 `file` 读。`status-code` 缺省 200，可选值 200–999。
`header` 给出应答头部：含 `:` 时以 `|` 分隔多条
`Name: value`，否则按 base64 解码后以换行分隔。
头部未给出 `Content-Type` 时用上面的缺省值。

`request-body-mock` 取相同参数，但不带 `status-code`。
第一条命中的行把其数据作为请求体发往上游，原本无请求体的请求也一样。
`header` 覆盖到请求头上。其后的请求体重写与请求脚本看到的是替换后的正文。

## 脚本

脚本由 QuickJS 执行。每行形式为 `名称 = 参数,参数,…`，参数为 `key=value`：

- ***`type`*** 脚本类型，见下。缺省 `generic`
- ***`script-path`*** 脚本路径，必填，相对资源目录（主目录下 `mitm/resources/`）。
  配置自身行写远程 URL 不抓取，该行不生效；
  模块行中的远程 URL 由模块资源机制抓取保存（见下文模块）
- ***`pattern`*** HTTP 类脚本的 URL 正则，必填
- ***`request-head` / `response-head`*** 头部条件正则。`response-head` 只用于 `http-response`
- ***`requires-body`*** 脚本需要完整正文。可选值 `true/1/yes` 与 `false/0/no`，
  `binary-body-mode`、`full-header-mode` 同
- ***`binary-body-mode`*** 正文以字节形式交给脚本
- ***`full-header-mode`*** 头部以 `{field, value}` 条目形式交给脚本
- ***`max-size`*** 脚本可读正文上限（字节），只用于 HTTP 类。`-1` 为取满
  `limits.body-buffer`，未写或写 `0` 时为 `limits.max-body-size`
- ***`cronexp`*** `cron` 类的 cron 表达式，必填
- ***`event-name`*** `event` 类的事件名，必填
- ***`timeout`*** 超时秒数，可带小数，须为正数。HTTP 类缺省 5 秒、上限 60 秒，
  任务类上限 3600 秒
- ***`argument` / `argument-json`*** 传给脚本的参数，字符串或 JSON。
  两者都写时以 `argument-json` 为准

`type` 可选值：

- ***`http-request`*** 请求发出前，`pattern` 命中时
- ***`http-response`*** 响应返回后，`pattern` 命中时
- ***`rule`*** 规则 `SCRIPT,<名称>,<策略>` 引用时，脚本以 `$done({matched})` 回答是否命中
- ***`dns`*** `hosts` 条目以脚本名引用该域名时，回答该域名的解析
- ***`cron`*** 按 `cronexp` 定时运行
- ***`event`*** 事件发生时：`network-changed`、`engine-started`、`profile-reloaded`
- ***`generic`*** 由宿主手动运行

名称可省略（` = type=…,script-path=…`），此时以脚本文件名作名称。
也接受 Loon 的旧式行：类型写在行首，其后是该类型的值，
再跟逗号分隔的参数，`tag` 给出名称：

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

旧式行的值依次是 HTTP 类的 `pattern`、`cron` 的 `cronexp`、`event` 的事件名；
`network-changed` 等同 `event` 类的 `network-changed` 事件。
旧式 HTTP 行的 URL 正则不区分大小写。

第一条 URL 与头部条件都命中的 HTTP 脚本运行，条件不合的让给下一条。
正文超过脚本上限时正文原样通过，脚本不运行。
脚本在配置读取时编译，编译不过的脚本在当时即被拒绝。
顶层 `return` 的脚本按函数体运行。

## 模块

Concord 直接读取四种模块格式：Surge `.sgmodule`、Loon 插件、Quantumult X 片段、
Stash `.stoverride`。模块经 `mitm.modules` 列入配置后生效：

```{.yaml linenums="1"}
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

`modules` 条目字段如下。`path` 与 `text` 无默认值：

- ***`name`*** 模块名，默认为空。模块间唯一，重名模块不生效
- ***`path`*** 模块文件路径，相对主目录下的 `mitm/` 目录
- ***`text`*** 模块全文，与 `path` 二选一。两者都给时以 `text` 为准
- ***`arguments`*** 模块参数，默认为空
- ***`attachments`*** 模块引用的相对路径到资源目录中文件的映射，默认为空
- ***`enabled`*** 默认开启。关闭时模块只被读取以保留其文件，不生效、不抓取远程文件

模块内按原格式的段读取。Surge 与 Loon 读 `[General]`、`[Host]`、`[Rule]`、
`[IP Rewrite]`、`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、
`[Map Local]`、`[MITM]`、`[Script]`、`[Ruleset <名称>]`，
Loon 另有 `[Rewrite]`、`[Argument]`、`[Remote Rule]`；
Quantumult X 读 `[rewrite_local]`、`[filter_local]`、`[task_local]` 与无段的裸行；
Stash 读顶层 `http`、`cron`、`rules`、`dns`、`hosts`、`rule-providers`、
`script-providers`、`arguments`。`[Proxy]`、`[Proxy Group]` 等代理段、
面板等应用专属段与未列出的段不生效。

`[MITM]` 段只读 `hostname`、`hostname-disabled`、`h2`、
`skip-server-cert-verify`、`client-source-address`
（Quantumult X 的 `skip_validating_cert`、`skip_src_ip` 同义）；
CA 相关的键由宿主管理，不读。`hostname` 的 `%INSERT%` 行排在前部，
`%APPEND%` 与不带标记的行跟在配置自身行之后。
`[General]` 段只读 `force-http-engine-hosts`（命中的明文 HTTP 过 HTTP 引擎，TLS 不解密）、`dns-server`、
`encrypted-dns-server`（`doh-server`/`doh3-server`/`doq-server`）、`skip-proxy`、
`tun-excluded-routes`（`bypass-tun`）、`tun-included-routes`（`include-tun`）、
`always-real-ip`（`real-ip`），其余键不生效。

`#!name`、`#!desc`、`#!author`、`#!icon`、`#!homepage`、`#!category`、
`#!system`、`#!arguments-desc` 只作展示；`#!requirement` 不成立或读不懂时
整个模块不生效，`#!arguments` 声明 Surge 参数（Loon 用 `[Argument]` 段）。
`module-language` 供需求判定读取语言。

模块的规则排在配置自身规则之前，按模块顺序。模块的规则集成为规则提供者。
模块的 DNS 与 hosts 条目改写配置的对应项。模块的 `skip-server-cert-verify` 只免校验它自己 `hostname` 命中的主机，覆盖全部主机时不生效。模块的 MITM 行跟在配置自身行之后。
模块的 `%INSERT%` 主机名排在主机列表前部。

`module-policy` 把模块的策略名映射到配置出站。未映射的名字按同名出站取，
找不到出站的模块规则被略去。读不懂的模块不生效，配置照常加载。

模块引用的远程文件（脚本、Map Local 文件、jq 文件等）经核心在后台抓取，
保存在 `mitm/resources/` 下以内容命名的文件中。文件未就绪的行在就绪后生效，
抓取失败保留先前保存的文件。至多四个模块同时抓取。
MITM 关闭时不抓取，也没有定时重抓。

## limits

`limits` 中为正数的字段覆盖缺省值，零或负数保持缺省。各平台缺省相同。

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
