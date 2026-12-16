# <span class="concord-new-title">脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

每行形式为 `名称 = 参数,参数,…`，语法同[脚本](../../script.md)。

行进入配置 `mitm.script`，跟在配置自身行之后，模块间按模块顺序，段内按行序。

省略本段时配置 `mitm.script` 保持不变。

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

`type` 省略或写空时为 `generic`，取值不区分大小写。

## <span class="concord-new-title">http-request</span> {#http-request}

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,script-path=https://cdn.test/check.js
```

`type=http-request` 的脚本在请求发出前运行。

`pattern` 与头部条件都命中的第一条运行。

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

`requires-body=true` 时等待完整请求体。

省略或为 `false` 时在请求头到达时运行。

### <span class="concord-new-title">脚本文件</span>

脚本文件由同一行的 [`script-path`](#script-path) 给出。

## <span class="concord-new-title">http-response</span> {#http-response}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

`type=http-response` 的脚本在响应返回后、交给客户端前运行。

`pattern` 与头部条件都命中的第一条运行。

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

`requires-body=true` 时等待完整响应体。

省略或为 `false` 时在响应头到达时运行。

### <span class="concord-new-title">脚本文件</span>

脚本文件由同一行的 [`script-path`](#script-path) 给出。

## <span class="concord-new-title">cron</span> {#cron}

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

`type=cron` 的脚本按同一行 `cronexp` 的 cron 表达式在本地时间定时运行。

不由流量触发。

### <span class="concord-new-title">`cronexp` 与 `script-path`</span>

`cronexp` 决定运行时刻。

[`script-path`](#script-path) 决定运行的脚本文件。

### <span class="concord-new-title">手动运行</span>

`cron` 脚本也可由宿主以名称手动运行。

## <span class="concord-new-title">event</span> {#event}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
```

`type=event` 的脚本在同一行 [`event-name`](#event-name) 指定的事件发生时运行。

不由流量触发。

### <span class="concord-new-title">手动运行</span>

`event` 脚本也可由宿主以名称手动运行。

## <span class="concord-new-title">generic</span> {#generic}

```text
[Script]
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

`type=generic` 的脚本由宿主以名称手动运行时运行。

### <span class="concord-new-title">`type` 省略或写空</span>

`type` 省略或写空的脚本行同为 `generic`。

### <span class="concord-new-title">触发条件</span>

本类型不带触发条件：

- `pattern`
- `cronexp`
- `event-name`

## <span class="concord-new-title">rule</span> {#rule}

```text
[Script]
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

`type=rule` 的脚本被 [`SCRIPT`](rule.md#script) 规则以名称引用时运行。

脚本回答该规则是否命中。

### <span class="concord-new-title">引用形式</span>

```text
[Rule]
SCRIPT,pick,Proxy
```

引用形式为 `SCRIPT,<名称>,<策略>`。

规则的策略决定命中后的出站，脚本本身不带策略。

## <span class="concord-new-title">dns</span> {#dns}

```text
[Script]
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

`type=dns` 的脚本被 [`[Host]`](host.md#script-target) 的 `script:<名称>` 目标以名称引用时运行。

脚本回答该域名的解析结果。

### <span class="concord-new-title">引用与脚本文件</span>

引用只决定哪个域名由该脚本解析。

脚本文件由同一行的 [`script-path`](#script-path) 给出。

## <span class="concord-new-title">event-name</span> {#event-name}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

`event` 类脚本运行的事件名，取值为：

- `network-changed`：网络变化
- `engine-started`：引擎启动
- `profile-reloaded`：配置重载

### <span class="concord-new-title">范围</span>

`event-name` 只决定 `event` 类脚本的触发事件。

其他类型不以它触发。

## <span class="concord-new-title">enable</span> {#enable}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

`enable=false`（`false` 不区分大小写）时该行脚本不运行。

### <span class="concord-new-title">其他值与省略</span>

`enable` 为其他值或省略时，脚本按其 `type` 运行。

### <span class="concord-new-title">与 `enabled`</span>

与 [`enabled`](#enabled) 任一为 `false` 时，脚本不运行。

## <span class="concord-new-title">enabled</span> {#enabled}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

`enabled=false`（`false` 不区分大小写）时该行脚本不运行。

### <span class="concord-new-title">其他值与省略</span>

`enabled` 为其他值或省略时，脚本按其 `type` 运行。

### <span class="concord-new-title">与 `enable`</span>

与 [`enable`](#enable) 任一为 `false` 时，脚本不运行。

## <span class="concord-new-title">script-path</span> {#script-path}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

该行运行时运行的脚本文件。

### <span class="concord-new-title">URL</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

`script-path` 为 URL 时脚本文件在后台抓取。

### <span class="concord-new-title">相对路径</span>

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

`script-path` 为相对路径时，脚本文件为 `attachments` 中对应的文件。

### <span class="concord-new-title">与 `type`</span>

`script-path` 与 `type` 相互独立。

`type` 决定何时运行，`script-path` 决定运行哪个文件。
