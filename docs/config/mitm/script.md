---
description: "Concord MITM 脚本：QuickJS 脚本行参数、http-request/http-response/rule/dns/cron/event 类型。"
---

# <span class="concord-new-title">脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

脚本由 QuickJS 执行。每行形式为 `名称 = 参数,参数,…`，参数为 `key=value`：

- ***`type`*** 脚本类型，见下。缺省 `generic`
- ***`script-path`*** 脚本路径，必填，相对资源目录（主目录下 `mitm/resources/`）。
  配置自身行写远程 URL 不抓取，该行不生效；
  模块行中的远程 URL 由[模块](modules/index.md)资源机制抓取保存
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
