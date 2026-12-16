---
description: "Concord MITM：HTTPS 拦截与解密、重写行、Map Local、脚本与 Surge/Loon/Stash/Quantumult X 模块格式。"
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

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

### <span class="concord-new-field">hostname</span>

解密的主机列表，默认为空。语法见下文。

### <span class="concord-new-field">hostname-disabled</span>

从合并后的 `hostname` 中取出的条目，按原文匹配，排除标记与端口一并计。
只覆盖它的条目不受影响。默认为空。

```{.yaml linenums="1"}
mitm:
  hostname-disabled: []
```

### skip-server-cert-verify

不校验上游服务器证书，默认关闭。

可选值 `true/false`，默认 `false`

### <span class="concord-new-field">skip-server-cert-verify-hostname</span>

`skip-server-cert-verify` 关闭时，单独免校验的主机列表。语法同 `hostname`，默认为空。

```{.yaml linenums="1"}
mitm:
  skip-server-cert-verify-hostname: []
```

### <span class="concord-new-field">client-source-address</span>

只为这些来源地址或 CIDR 的客户端解密，`-` 前缀为排除。空为全部客户端。

```{.yaml linenums="1"}
mitm:
  client-source-address: []
```

### <span class="concord-new-field">auto-quic-block</span>

默认开启。TLS 可解密且来源符合 `client-source-address` 时，
丢弃发往 `hostname` 命中主机与端口的新 UDP 流，不检查载荷是否为 QUIC，
迫使客户端回退到可解密的 TCP/TLS。无端口的 `hostname` 条目只覆盖 80 与 443 端口。

```{.yaml linenums="1"}
mitm:
  auto-quic-block: true
```

### <span class="concord-new-field">url-rewrite</span>

URL 重写行，默认为空。见下文。

### <span class="concord-new-field">header-rewrite</span>

请求头/响应头重写行，默认为空。见下文。

### <span class="concord-new-field">body-rewrite</span>

请求体/响应体重写行，默认为空。见下文。

### <span class="concord-new-field">map-local</span>

以本地数据直接应答请求的行，默认为空。见下文。

### <span class="concord-new-field">request-body-mock</span>

以本地数据替换请求体的行，参数同 `map-local`，但不带 `status-code`。默认为空。

```{.yaml linenums="1"}
mitm:
  request-body-mock: []
```

### <span class="concord-new-field">script</span>

QuickJS 脚本行，默认为空。见下文。

### <span class="concord-new-field">decrypt-tls</span>

关闭时 HTTPS 原样转发，只处理明文 HTTP。默认未设置，
通常由宿主应用按 CA 信任状态写入。

```{.yaml linenums="1"}
mitm:
  # decrypt-tls: false
```

### <span class="concord-new-field">ca-fingerprint</span>

宿主已验证的 CA 指纹，TLS 只用这张 CA 解密。默认为空，通常由宿主应用写入。

```{.yaml linenums="1"}
mitm:
  ca-fingerprint: ""
```

### h2

对客户端提供 HTTP/2，默认关闭。对服务器始终提供。

可选值 `true/false`，默认 `false`

### <span class="concord-new-field">limits</span>

资源上限，默认为空。见下文。

### <span class="concord-new-field">modules</span>

生效的模块列表，默认为空。见下文。

### <span class="concord-new-field">module-policy</span>

模块策略名到配置出站名的映射，默认为空。见下文模块示例。

### <span class="concord-new-field">module-language</span>

模块需求判定读取的语言，默认为空。

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

### <span class="concord-new-field">hostname 语法</span>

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

## <span class="concord-new-field">重写行</span>

行内以空格分字段，双引号括起的片段是一个字段。URL 模式与各正则均为正则表达式。

请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、请求体重写、请求脚本。
响应依次经过响应头重写、响应体重写、响应脚本。

`header-rewrite`、`body-rewrite`、`map-local` 与 HTTP 脚本可在 URL 后带头部条件
`request-head <正则>`，响应类规则还可带 `response-head <正则>`。
条件匹配整个头部文本：请求行或状态行在前，其后每行一个 `Name: value`，行尾为 CRLF。
各阶段的规则在阶段开始时选定，阶段内的重写不改变条件所见内容。

### <span class="concord-new-field">url-rewrite</span>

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

### <span class="concord-new-field">header-rewrite</span>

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

### <span class="concord-new-field">body-rewrite</span>

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

正则形式按多行匹配，成对给出模式与替换。jq 形式以 jq 表达式变换 JSON 正文。
表达式超时（5 秒）或输出嵌套达 128 层时，正文原样通过。

### <span class="concord-new-field">map-local 与 request-body-mock</span>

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

## <span class="concord-new-field">脚本</span>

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

## <span class="concord-new-field">模块</span>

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

格式按内容识别，不看文件名。没有形如 `[…]` 的行、能按 YAML 读，
且顶层含 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、
`hosts` 之一的是 Stash。其余按段式文本读，缺省为 Surge；
出现 `[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 之一识别为 Loon；
出现 `[rewrite_local]`、`[filter_local]`、`[task_local]`、
`[rewrite_remote]`、`[filter_remote]`、`[server_remote]` 之一，
或第一个段之前有可识别的 Quantumult X 裸行，识别为 Quantumult X；
两类标记都有时以最后出现的为准。
段式文本按段名读行，不按识别结果关门：
Surge 的段在 Loon 插件里同样生效，`[MITM]` 在 Quantumult X 片段里同样生效；
下文各格式的别名键同样按段读，不限识别结果。
段名与 `键 = 值` 的键不区分大小写。

段式文本的空行与 `#`、`;`、`//` 开头的行忽略。
`#!name`、`#!desc`、`#!author`、`#!icon`、`#!homepage`、`#!category`、
`#!system`、`#!arguments-desc` 只作展示，取首个非空值，值中的 `\n` 读作换行；
`#!system` 不使模块失效。`#!requirement` 是需求表达式，
不成立或读不懂时整个模块不生效。表达式可用 `&&`/`AND`、`||`/`OR`、
`!`/`NOT`、括号与比较 `=`、`==`、`!=`、`<>`、`>`、`<`、`>=`、`=>`、
`<=`、`=<`、`BEGINSWITH`、`CONTAINS`、`ENDSWITH`、`LIKE`（`*`、`?` 通配）、
`MATCHES`（正则，整串匹配）。变量 `SYSTEM` 为 `macOS`、`iOS`、`tvOS`
或空（其他系统），`LANGUAGE` 为 `module-language`，
`CORE_VERSION` 按 `6010000` 判定，
`SYSTEM_VERSION`、`DEVICE_MODEL`、`DEVICE_NAME` 为空串；未知变量读不懂。
单行也可带需求：行首 `#!REQUIREMENT <表达式> <行>`
（表达式含空格时用双引号括起），或行尾 ` #!REQUIREMENT <表达式>`、
` //!REQUIREMENT <表达式>`、` #!IOS-ONLY`、` #!MACOS-ONLY`、` #!TVOS-ONLY`
（系统标记也可写 `//!` 开头）；
不成立或读不懂的行不生效。

### <span class="concord-new-field">Surge（.sgmodule）</span>

参数由 `#!arguments=名:缺省值,…` 声明，缺省值可省略，
为 `true`/`false` 时是开关，其余是文本。行中的 `{{{名}}}` 在读行前
替换为 `arguments` 给的值或缺省值；未声明的占位符原样保留。

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

读以下段：`[General]`、`[Host]`、`[Rule]`、`[IP Rewrite]`、
`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`、
`[MITM]`、`[Script]`、`[Ruleset <名称>]`。

- ***`[General]`*** 只读 `force-http-engine-hosts`（命中的明文 HTTP
  过 HTTP 引擎，TLS 不解密，主机语法同 `hostname`）、`dns-server`、
  `encrypted-dns-server`、`skip-proxy`、`tun-excluded-routes`、
  `tun-included-routes`、`always-real-ip`，其余键不生效。
  值是逗号分隔的列表。`%INSERT%` 排在配置对应列表之前，
  `%APPEND%` 排在其后，不带标记的替换配置对应列表；
  `force-http-engine-hosts` 与 `tun-included-routes` 不分标记，一律追加。
  DNS 服务器写 IP（可带端口，IPv6 用方括号）、`system`/`syslib`，
  或 `udp`、`tcp`、`tls`、`https`、`http`、`quic`、`system`、`dhcp`、
  `rcode` 方案的 URL；一项读不懂则整行不生效。
  同时给出 `dns-server` 与 `encrypted-dns-server` 时，
  加密的成为 `dns.nameserver`，明文的成为 `dns.default-nameserver`；
  只给其一时成为 `dns.nameserver`。`skip-proxy` 是代理绕过列表，
  `always-real-ip` 是 fake-ip 过滤列表，
  `tun-*-routes` 写 CIDR 或单个 IP（按 /32、/128 读）。
- ***`[Host]`*** 每行 `域名 = 目标`。目标是逗号分隔的 IP 或别名域名，
  或 `server:<DNS 服务器>`（该域名的 `nameserver-policy`），
  或 `script:<脚本名>`（由该 `dns` 脚本解析）。同域名后行覆盖前行。
- ***`[Rule]`*** 每行 `类型,载荷,策略[,选项…]`，行尾空格后的
  `//`、`#`、`;` 注释忽略，双引号括起的载荷可含逗号。
  类型读 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
  `DOMAIN-REGEX`、`IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR`、
  `DEST-PORT`、`DST-PORT`、`SRC-PORT`、`IN-PORT`、`PROCESS-NAME`、
  `PROCESS-PATH`、`GEOIP`、`IP-ASN`、`GEOSITE`、`NETWORK`（`TCP`/`UDP`）、
  `URL-REGEX`、`USER-AGENT`、`SCRIPT`、`RULE-SET`、`DOMAIN-SET`，
  以及逻辑规则 `AND`/`OR`/`NOT`（`AND,((类型,载荷),(类型,载荷))`，
  `NOT` 只取一个）和 `PROTOCOL`（`TCP`/`UDP`；`QUIC` 只在逻辑规则内读，
  按 UDP）。IP 载荷可省前缀长度。端口写单值、`80-90`、`80/443`，
  或 `>=8000`、`>8000`、`<=8000`、`<8000`。
  策略写 `DIRECT`、`REJECT`、`REJECT-DROP`、`REJECT-NO-DROP`、
  `REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、
  `REJECT-200`、`REJECT-VIDEO`，或经 `module-policy` 映射的名字。
  选项读 `no-resolve`、`extended-matching`（域名同时匹配 SNI 与 Host 头）、
  `pre-matching`（接受，无效果）、`requires-resolve`（只对 `SCRIPT` 规则）；
  其余选项忽略。`FINAL`、`MATCH` 不生效；
  `CELLULAR-RADIO`、`CELLULAR-CARRIER`、`SUBNET`、`DEVICE-NAME`、
  `MAC-ADDRESS`、`HOSTNAME-TYPE` 与未列出的类型不生效。
  `RULE-SET`/`DOMAIN-SET` 的载荷写 URL（可带 `update-interval=<秒>`，
  负数按 0 即不更新；`DOMAIN-SET` 为一行一域名）、内建集 `LAN`/`SYSTEM`、
  `[Ruleset <名称>]` 段名（按原文匹配），
  或 `attachments` 给出的相对路径；都不是则该行不生效。
- ***`[Ruleset <名称>]`*** 每行一条无策略规则，类型同 `[Rule]`，
  `no-resolve` 保留。段内的 `RULE-SET`、`DOMAIN-SET` 不生效。
- ***`[IP Rewrite]`*** 每行 `地址[/前缀] = reject` 或 `= drop`，
  分别按拒绝与静默丢弃读。`reflect` 与其他动作不生效。
- ***`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`***
  行语法同上文 `url-rewrite`、`header-rewrite`、`body-rewrite`、`map-local`。
  URL 重写替换中含 `{{{GATEWAY_ADDRESS}}}` 的行不生效。
- ***`[MITM]`*** 只读 `hostname`、`hostname-disabled`、`h2`、
  `skip-server-cert-verify`、`client-source-address`，其余键不生效。
  `hostname` 的 `%INSERT%` 行排在配置 `hostname` 之后、
  其他模块的追加行之前，`%APPEND%` 与不带标记的行跟在配置行之后；
  `hostname-disabled` 与 `client-source-address` 的标记不分位置。
  `h2`、`skip-server-cert-verify` 只认 `true`（不区分大小写），
  其他值不改变现状。`skip-server-cert-verify` 只免校验本模块
  `hostname` 命中的主机，`*` 条目不计入，其余条目照常。
  `ca-p12`、`ca-passphrase`、`ca-keystore-name`、`keystore`、`p12`、
  `passphrase` 由宿主管理，不读。
- ***`[Script]`*** 行语法同上文 `script`，类型读 `http-request`、
  `http-response`、`cron`、`event`、`generic`、`rule`、`dns`；
  `event` 只认 `network-changed`、`engine-started`、`profile-reloaded`，
  其他事件不生效。`enable=false` 或 `enabled=false` 的行不生效。

`[Proxy]`、`[Proxy Group]`、`[proxy-groups]`、`[proxies]` 不生效。
`[Panel]`、`[Ponte]`、`[DHCP]`、`[SSID Setting]`、`[MTProto]`、
`[Snell Server]`、`[Replica]`、`[Tiles]`、`[Keystore]`、`[WireGuard]`、
`[WireGuard <名称>]`、`[Tailscale <名称>]` 等应用专属段与未列出的段不生效。

### <span class="concord-new-field">Loon 插件</span>

在 Surge 的段之外另读 `[Rewrite]`、`[Argument]`、`[Remote Rule]`；
`[Plugin]` 只用于识别格式，其行不读。`#!tag` 在没有 `#!category` 时
作分类展示。

`[Argument]` 每行声明一个参数：
`名 = input|select|switch[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]`。
`select` 的首个值是缺省值，`input` 的首个值也是缺省值，
`switch` 只取 `true`/`false`、无值时缺省 `false`。
`type=number` 只用于 `input`/`select`，`type=boolean` 只用于 `switch`；
`tag`、`desc` 的值可含逗号。控件或类型读不懂的行不生效。
旧式行与 Surge 段的行中，`{名}` 与 `${名}` 在读行前替换为参数值
（`{{{名}}}` 同 Surge 先替换）；未声明的占位符原样保留。

`[General]` 另认别名：`doh-server`、`doh3-server`、`doq-server`
同 `encrypted-dns-server`，`bypass-tun` 同 `tun-excluded-routes`，
`include-tun` 同 `tun-included-routes`，`real-ip` 同 `always-real-ip`。
不带标记的列表排在配置对应列表之后，不替换；
`dns-server` 与加密 DNS 同时给出时合并为 `dns.nameserver`。
DNS 服务器另可写 `h3://…`，按 HTTP/3 的 DoH 读。
`[Rule]` 可省策略（第三段是选项或为空时按 `DIRECT`），
也可整行写 `<规则集 URL>,<策略>[,选项…]`。
`[Remote Rule]` 每行 `<URL>[,<策略>][,policy=<策略>][,tag=<名>][,enabled=false]`，
无策略按 `DIRECT`，`enabled=false` 不生效，其余参数忽略。

`[Rewrite]` 旧式行以空格分字段，双引号或行首/等号后的单引号括起的片段
是一个字段：`<URL 正则> [-|_] <动作> <值…>`。动作读：

- `reject`、`reject-drop`、`reject-no-drop`、`reject-200`、`reject-img`、
  `reject-tinygif`、`reject-dict`、`reject-array`、`reject-video`；
- `302`、`307`、`header`，写 `<正则> <动作> <目标>` 或
  `<正则> <目标> <动作>`；只写 `<正则> <目标>` 按 `header`；
  `<正则> url …` 按上文 `url-rewrite` 行读；
- `header-add`、`header-del`、`header-replace`、`header-replace-regex`，
  可带 `request-`/`response-` 前缀（不带为请求头）。
  一行可写多组：`header-add <名> <值> <名> <值>`，
  `header-replace-regex` 每组为 `<名> <正则> <替换>`，`header-del` 每组一个名；
- `body-replace-regex <正则> <替换> …`（成对）、
  `body-json-jq <jq 表达式>`（取行尾余下文本），
  可带 `request-`/`response-` 前缀；
- `body-json-add`、`body-json-replace`（`<键路径> <值> …` 成对）、
  `body-json-del`（`<键路径> …`），可带 `request-`/`response-` 前缀。
  键路径点分写，`[n]` 取数组项，可带 `$` 前缀；
  值按 JSON 读，读不懂按字符串，`\x20` 读作空格；
- `mock-request-body`、`mock-response-body`，其后是 `键=值` 参数：
  `data-type`、`data`、`data-path`（文件）、`mock-data-is-base64=true`，
  响应另可带 `status-code`（200–599）。`data-type` 缺省 `text`，
  可选值 `json`、`text`、`text/event-stream`、`css`、`html`、`javascript`、
  `plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4`、`form-data`。

`[Rewrite]` 与 `[Script]` 还读新式行。重写行形如
`request if <条件> then <动作>[ | <动作>…]`，`response` 同理；
脚本行形如 `request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]`，
触发也可写 `response if …`、`cron "<表达式>"`、`generic`、`network-changed`
（后三者后接 `then script(…)`）。
条件是 `${变量} == <值>` 或 `${变量} ~= /<正则>/[ims]`
（正则也可由字符串参数给出），
以 `&&`、`||` 与括号组合。变量读 `${url}`、`${request.method}`、
`${response.status}`（只用于 `response` 行）、
`${request.header['<名>']}`、`${response.header['<名>']}`，
或已声明的参数名；参数条件在加载时判定，不成立则整行不生效。
头部 `== null` 表示该头不存在，状态与数字比较。
`||` 或括号组内混写 URL 与头部、或混写请求头与响应头，整行不生效。
`~=` 后可写 `as <名>` 捕获，`${<名>.<组号>}` 只可用于
`url.replace`/`redirect` 的替换串；模板中写 `${url}`、
`${request.…}`、`${response.…}` 或其他位置的捕获，整行不生效。

```text
[Argument]
enabled = switch,true,tag=启用
[Rewrite]
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads") | response.header.set("Cache-Control", "no-store")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

新式动作读 `url.replace("<目标>")`、`redirect(302|307, "<目标>")`、
`reject(<状态码>[, "<正文>"])`、`reject_img`、`reject_dict`、`reject_array`、
`reject_video`（后四者只取状态码，200–599）、
`request.header.add/set/del/replace` 与 `response.header.…`
（`add`/`set` 取名与值，`del` 取名，`replace` 取名、正则、替换）、
`request.body.replace` 与 `response.body.replace`（正则、替换）、
`request.json.add/replace/delete` 与 `response.json.…`
（键路径同旧式，值可写字符串、数字、`true`/`false`/`null`、
反引号括起的 JSON 或参数）、
`request.json.jq`、`response.json.jq`（jq 表达式）、
`request.json.jq_file`、`response.json.jq_file`（jq 文件）、
`request.body.mock`、`response.body.mock` 与 `…mock_file`
（内容类型、数据或文件；响应另可带状态码，其后可带 base64 标记，
请求只可带 base64 标记；内容类型同旧式 `data-type`）。
`request.…` 动作只用于 `request` 行，`response.…` 只用于 `response` 行；
`url.replace`、`redirect`、`reject…` 的条件不得测响应。
响应 mock 只能单独出现或与 `response.header.…` 同行，且条件不得测响应。
头部、JSON、正文替换动作的参数可写等长数组，一次写多组。
双引号串中 `${参数名}` 填入参数值，`\n`、`\r`、`\t` 按转义读，
`\${` 是字面 `${`；反引号串原样取，两个反引号读作一个。

新式脚本的路径是固定字符串，不填参数；参数写字符串，
或 `{${名}, ${名}}` 按名取已声明参数并保留类型，无值的参数为 `null`。
`with` 选项读 `enable`、`debug`、`tag`、`img_url`、`timeout`，
HTTP 脚本另读 `requires_body`、`binary_body_mode`；
`debug`、`img_url` 读后无效果，未列出的选项使整行不生效。
`enable=false` 或开关参数为假时不生效。
超时缺省 HTTP 脚本 20 秒、任务脚本 300 秒。
响应脚本的条件必须在每种命中下都测 URL，条件中不得捕获。
旧式脚本行同上文 `script` 的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 按名取参数并保留类型。

不读的段与键同 Surge；`[General]`、`[MITM]` 未列出的键不生效。

### <span class="concord-new-field">Quantumult X 片段</span>

读 `[rewrite_local]`、`[filter_local]`、`[task_local]`，
以及第一个段之前的裸行。三个段内逐行按行形识别，不按段名分工；
段外的裸行只在第一个段之前读。`[rewrite_remote]`、`[filter_remote]`、
`[server_remote]` 的行不生效；`[server_local]`、`[policy]` 不生效，
`[http_backend]` 不生效。`[mitm]` 段同 Surge 的 `[MITM]`。

每行按以下行形识别：

- ***MITM 键*** `hostname = …`、`skip_validating_cert = true`、
  `skip_src_ip = <IP>[,…]`。`skip_src_ip` 的每项按排除的
  `client-source-address` 读；`skip_validating_cert` 只免校验
  本片段 `hostname` 命中的主机，`*` 条目不计入。
  `skip_dst_ip` 不生效，`p12`、`passphrase` 由宿主管理不读。
  裸行只认这六个键；`hostname-disabled`、`h2` 等键写在 `[mitm]` 段内才读。
- ***过滤规则*** `<类型>,<载荷>,<策略>[,选项…]`。类型读 `host`、
  `host-suffix`、`host-keyword`、`host-wildcard`、`ip-cidr`、`ip6-cidr`、
  `geoip`、`ip-asn`、`user-agent`，对应 Surge 的 `DOMAIN` 等类型；
  `final` 不生效。策略 `proxy` 按 `PROXY` 读，其余同 Surge 的 `[Rule]`。
  选项 `force-cellular`、`multi-interface`、`multi-interface-balance`、
  `via-interface` 丢弃，其余选项同 `[Rule]`。
- ***重写*** `<URL 正则> url <类型> …`，或
  `<URL 正则> <请求头正则> url-and-header <类型> …`
  （头部正则可含空格，URL 正则不含空格）。类型读：
  `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array`（无参数）；
  `302`、`307`（后跟一个目标）；
  `request-header`、`response-header`、`request-body`、`response-body`
  （形如 `<正则> <类型> <替换>`，类型在两值之间再写一次，两值可含空格）；
  `jsonjq-request-body`、`jsonjq-response-body`（后跟 jq 表达式）；
  `echo-response`（形如
  `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>`，
  以该文件为正文应答）；`script-request-header`、`script-request-body`、
  `script-response-header`、`script-response-body`、`script-echo-response`、
  `script-analyze-echo-response`（后跟脚本路径，取首个字段；
  带 `body` 的等完整正文，`echo` 两类按请求脚本读）。
- ***任务*** `<cron 表达式> <脚本>[,tag=<名>][,enabled=false][,img-url=<URL>]`，
  cron 表达式为五或六段，脚本须含 `.js` 或 `://` 才按任务识别；
  或 `event-network <脚本>[,参数…]`（网络变化事件）、
  `event-interaction <脚本>[,参数…]`（手动运行）。
  其他 `event-…` 不生效。`enabled=false` 不生效，
  `require-devices` 使该行不生效，`img-url` 与未列出的参数忽略。
  任务超时按 60 秒。

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

不读的段与键同 Surge；未列出的段不生效，
`[rewrite_local]` 等段内识别不了的行不生效。

### <span class="concord-new-field">Stash 覆写（.stoverride）</span>

顶层展示键读 `name`、`desc`、`icon`、`category`、`author`、`homepage`；
`openUrl`、`manual`、`date`、`version` 不保存，`arguments-version` 无效果。

`arguments` 是参数名到声明的映射：`type` 写 `input`、`select`、`switch`
（其他或缺省按 `input`），`title`、`description`、`default`、
`options`（每项写 `{value, label}` 或直接写值）、`value-type: integer`。
选项全为整数或 `value-type: integer` 时参数按数字读；
`switch` 无 `default` 时缺省 `false`。声明不是映射的参数跳过。
除展示键外，所有值中的 `${args.<名>}` 在读前填入：
整串只有一个引用时保留参数类型，串内引用填文本，
`${args.<名>|json}` 填 JSON，`$${args.<名>}` 是字面文本；
未声明的引用原样保留。映射的键不填。

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

顶层只读 `http`、`cron`、`rules`、`rule-providers`、`script-providers`、
`dns`、`hosts`、`arguments`。`proxies`、`proxy-groups`、`proxy-providers`
不生效，`tiles` 不生效，未列出的顶层键不生效。

- ***`http`*** 各键的值是列表。`mitm` 每项一个主机：
  不带端口按 443，`:*` 为全部端口，`:<端口>` 限定端口。
  `force-http-engine` 每项一个主机，同 `force-http-engine-hosts`。
  `url-rewrite`（或 `rewrite`）每项 `<URL 正则> [<替换>] <类型>`，
  类型读 `reject`、`reject-200`、`reject-img`、`reject-dict`、
  `reject-array`（替换可省或写 `-`）、`302`、`307`、
  `transparent`、`header`（后四者须给替换）。
  `header-rewrite` 每项
  `<URL 正则> request-add|request-del|request-replace|request-replace-regex <名> [值]`
  或 `response-…` 同式；`add`/`replace` 的值取行尾余下文本，
  `replace-regex` 其后写 `<正则> <替换>`。
  `body-rewrite` 每项 `<URL 正则> request-<动作> …` 或 `response-<动作> …`，
  动作读 `replace-regex`（正则与替换成对）、`jq`（其后为 jq 表达式）、
  `json-add`、`json-replace`（键路径与值成对）、`json-del`（键路径），
  键路径同 Loon。`json-add` 只写缺失或为 `null` 的路径，
  `json-replace`、`json-del` 只动既非 `null` 也非 `false` 的路径。
  `mock` 每项是映射：`match`（URL 正则，必填）、`text` 或 `base64`
  （两者都给时取 `base64`）、`status-code`（缺省 200）、
  `headers`（名到值或值列表，覆盖缺省 `Content-Type`）。
  `script` 每项是映射：`name`（必填）、`type`（`request`/`response`，
  其他不生效）、`match`（URL 正则，必填）、`require-body`、`binary-mode`、
  `max-size`、`timeout`、`argument`（字符串）。
  `http` 下非列表的值不生效，其中 `ca`、`ca-passphrase` 由宿主管理不读；
  未列出的列表键每项不生效。
- ***`cron`*** 只读 `script` 列表，每项同 `http.script`，
  以 `cron` 给表达式（必填），`type` 与 `match` 不读。
  `cron` 下其他键不生效。
- ***`script-providers`*** 按脚本名给来源：`url` 或 `path`
  （都给时取 `url`），或 `payload`（脚本全文）；
  其余键如 `interval` 不读。脚本找不到同名提供者时不生效。
- ***`rules`*** 每项一行规则，语法同 Surge 的 `[Rule]`。
- ***`rule-providers`*** 按名声明规则集，`rules` 中以
  `RULE-SET,<名>,<策略>` 引用。`behavior` 必填，读 `domain`、`ipcidr`、
  `classical`；`format` 读 `yaml`（缺省）、`text`、`mrs`
  （`classical` 不可配 `mrs`）。`type: inline` 时 `payload` 是列表：
  `classical` 每项一条无策略规则，`domain` 每项一个域名，
  `ipcidr` 每项一个 CIDR。`type: http` 或省略 `type` 时须给 `url`，
  `interval` 为更新间隔秒数。`type: file` 与其他类型不生效。
- ***`dns`*** 只读 `nameserver`、`default-nameserver`、`fake-ip-filter`
  （列表或单值）与 `nameserver-policy`（域名到服务器或服务器列表），
  其余键不生效。服务器写法同 Surge 的 `[General]`。
  三个列表键的行尾注释写 `#!append` 时排在配置对应列表之后，
  写 `#!replace` 时替换配置对应列表，不写时排在其前。
- ***`hosts`*** 域名到目标或目标列表，目标同 Surge 的 `[Host]`。

模块的规则排在配置自身规则之前，按模块顺序；模块的规则集成为规则提供者。
模块的 MITM 重写行与脚本行跟在配置自身行之后，按模块顺序。

`module-policy` 把模块的策略名映射到配置出站。未映射的名字按同名出站取，
找不到出站的模块规则被略去。读不懂的模块不生效，配置照常加载。

模块引用的远程文件（脚本、Map Local 文件、jq 文件等）经核心在后台抓取，
保存在 `mitm/resources/` 下以内容命名的文件中。文件未就绪的行在就绪后生效，
抓取失败保留先前保存的文件。至多四个模块同时抓取。
MITM 关闭时不抓取，也没有定时重抓。

## <span class="concord-new-field">limits</span>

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
