---
description: "Concord MITM Loon
插件：[Argument] 参数、[Rewrite]
旧式与新式行、新式脚本行。"
---

# <span class="concord-new-title">Loon 插件</span> <span class="concord-new-badge">✦ Concord 新增</span> {#loon}

Loon 插件与 Surge 模块共用一部分段，另外有：

- `[Argument]` 可调参数
- `[Remote Rule]` 远程规则集
- `[Rewrite]` 旧式行与新式行
- `[Script]` 新式行

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
host = input,api.example.com,tag=接口域名
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

### <span class="concord-new-title">[Argument]</span>

```text
enabled = switch,true
host = input,api.example.com
```

`[Argument]` 声明开关 `enabled` 与文本 `host`，
其值可在模块设置中更改。

### <span class="concord-new-title">[Rule]</span>

```text
DOMAIN-SUFFIX,example.com
```

`[Rule]` 行未写策略，策略为 `DIRECT`。

### <span class="concord-new-title">[Rewrite] 旧式行</span>

```text
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
```

`[Rewrite]` 前两行是旧式行：拒绝请求、添加请求头，
`{host}` 替换为参数 `host` 的值。

### <span class="concord-new-title">[Rewrite] 新式行</span>

```text
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
```

第三行是新式行： 开关为真且 URL 命中时，删除响应 JSON 中的
`data.ads`。

### <span class="concord-new-title">[Script]</span>

```text
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

`[Script]` 是新式脚本行，运行时间为每天 9 点。

### <span class="concord-new-title">[MITM]</span>

```text
hostname = api.example.com, ads.example.com
```

`[MITM]` 的 `hostname` 列出
`api.example.com` 与 `ads.example.com`。

### <span class="concord-new-title">共用段</span>

```text
[General]
[Rule]
[Script]
```

`[General]` 的 Surge 键、`[Rule]` 的基本写法与
`[Script]` 的旧式行在
[Surge 模块](../surge/index.md) 中。

### <span class="concord-new-title">#!tag</span>

```text
#!tag=<分类>
```

元数据中没有 `#!category` 时， `#!tag` 是分类展示文字。

## <span class="concord-new-title">参数</span> {#argument}

`[Argument]`
中参数的声明与参数值的使用，见[参数](argument.md)。

## <span class="concord-new-title">通用配置别名与差异</span> {#general-aliases}

`[General]` 中 Surge 键的别名，以及与 Surge 的差异，
见[通用配置别名与差异](general.md)。

## <span class="concord-new-title">规则与远程规则集</span> {#rule-remote-rule}

`[Rule]` 与 `[Remote Rule]` 中规则行与远程规则集的写法，
见[规则与远程规则集](rule.md)。

## <span class="concord-new-title">复写（旧版语法）</span> {#rewrite-legacy}

`[Rewrite]` 旧式行包含：

- 拒绝类动作
- 改写 URL
- 头部动作
- 正文动作
- mock 正文

见[复写（旧版语法）](rewrite-legacy.md)。

## <span class="concord-new-title">复写（新版语法）</span> {#rewrite-new}

`[Rewrite]` 新式行由条件、捕获、动作与字符串组成，
见[复写（新版语法）](rewrite-new.md)。

## <span class="concord-new-title">脚本（新版语法）</span> {#script-new}

`[Script]` 新式脚本行包含触发、参数与 `with` 选项，
见[脚本（新版语法）](script.md)。
