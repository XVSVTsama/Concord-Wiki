# <span class="concord-new-title">脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

行进入配置 `mitm.script`，跟在配置自身行之后，模块间按模块顺序、段内按行序，省略本段时配置 `mitm.script` 保持不变；`type` 省略或写空时为 `generic`，取值不区分大小写，脚本文件由同一行的 [`script-path`](#script-path) 给出。

## <span class="concord-new-title">http-request</span> {#http-request}

```text
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

在请求发出前运行，`pattern` 与头部条件都命中的第一条运行；`requires-body=true` 时等待完整请求体，省略或为 `false` 时在请求头到达时运行。

## <span class="concord-new-title">http-response</span> {#http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

在响应返回后、交给客户端前运行，`pattern` 与头部条件都命中的第一条运行；`requires-body=true` 时等待完整响应体，省略或为 `false` 时在响应头到达时运行。

## <span class="concord-new-title">cron</span> {#cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

按同一行 `cronexp` 的 cron 表达式在本地时间定时运行，不由流量触发，也可由宿主以名称手动运行。

## <span class="concord-new-title">event</span> {#event}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

在同一行 [`event-name`](#event-name) 指定的事件发生时运行，不由流量触发，也可由宿主以名称手动运行。

## <span class="concord-new-title">generic</span> {#generic}

```text
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

由宿主以名称手动运行时运行，`type` 省略或写空的脚本行同为 `generic`；本类型不带触发条件（`pattern`、`cronexp`、`event-name`）。

## <span class="concord-new-title">rule</span> {#rule}

```text
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

被 [`SCRIPT`](rule.md#script) 规则以名称引用时运行，脚本回答该规则是否命中；规则的策略决定命中后的出站，脚本本身不带策略。

## <span class="concord-new-title">dns</span> {#dns}

```text
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

被 [`[Host]`](host.md#script-target) 的 `script:<名称>` 目标以名称引用时运行，脚本回答该域名的解析结果，引用只决定哪个域名由该脚本解析。

## <span class="concord-new-title">event-name</span> {#event-name}

```text
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

`event` 类脚本运行的事件名（`network-changed` 网络变化、`engine-started` 引擎启动、`profile-reloaded` 配置重载），只决定 `event` 类脚本的触发事件，其他类型不以它触发。

## <span class="concord-new-title">enable</span> {#enable}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

`enable=false`（`false` 不区分大小写）时该行脚本不运行，为其他值或省略时按其 `type` 运行；与 [`enabled`](#enabled) 任一为 `false` 时脚本不运行。

## <span class="concord-new-title">enabled</span> {#enabled}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

`enabled=false`（`false` 不区分大小写）时该行脚本不运行，为其他值或省略时按其 `type` 运行；与 [`enable`](#enable) 任一为 `false` 时脚本不运行。

## <span class="concord-new-title">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

该行运行时运行的脚本文件，与 `type` 相互独立（`type` 决定何时运行）；为 URL 时脚本文件在后台抓取，为相对路径时脚本文件为 `attachments` 中对应的文件。
