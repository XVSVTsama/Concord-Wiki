---
description: "Concord 代理组通用字段：select、url-test、fallback、load-balance 与 smart 五种选路组的成员与健康检查选项。"
---

# 通用字段

代理组把若干节点、其他代理组或代理集合组合成一个出站，并按各自的策略挑选实际使用的成员。共有五种类型：

* [select](select.md)：完全由手动选择决定出口。
* [url-test](url-test.md)：依据延迟探测结果挑选当前最快的成员。
* [fallback](fallback.md)：按配置顺序采用第一个探测可用的成员。
* [load-balance](load-balance.md)：在成员之间分摊连接。
* [smart](smart.md)：综合探测延迟与近期连接质量打分选路。

此外还会自动生成[预置代理组](built-in.md) `GLOBAL`。

```{.yaml linenums="1"}
proxy-groups:
- name: "proxy"
  type: select
  proxies:
  - DIRECT
  - ss
  use:
  - provider1
  use-position:
    provider1: 1

  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  lazy: true
  empty-fallback: COMPATIBLE
  timeout: 5000
  max-failed-times: 5

  disable-udp: true
  include-all: false
  include-all-proxies: false
  include-all-providers: false
  filter: "(?i)港|hk|hongkong|hong kong"
  exclude-filter: "美|日"
  exclude-type: "Shadowsocks|Http"
  expected-status: 204
  hidden: true
  icon: xxx
```

各类型专用的字段见对应页面：`select` 使用 `default-selected`，`url-test` 使用 `tolerance`，`load-balance` 使用 `strategy` 与 `hash-key`，`smart` 使用 `tolerance` 与 `policy-priority`。

## name

必填，是代理组在规则、其他代理组的成员列表和面板中使用的名称。不能与已有节点、其他代理组或内置出站同名，`DIRECT`、`REJECT` 等保留名称也不可用；唯一例外是 `GLOBAL`，其定义方式见[预置代理组](built-in.md)。

## type

必填，决定选路方式，可取 `select`、`url-test`、`fallback`、`load-balance` 或 `smart`。旧式的 `relay` 组已移除；串联出站使用 `dialer-proxy`。

## proxies

成员名称列表，可写入[出站代理](../proxies/index.md)、[内置出站](../proxies/built-in.md)（例如 `DIRECT`、`REJECT`）或其他代理组。

代理组引用其他组时不可形成循环。

## use

列出[代理集合](../proxy-providers/index.md)的名称，来自这些集合的节点会出现在组内，并按集合内的顺序加入。这里只能填写集合名称，不能写节点或组名。

`proxies` 与 `use` 至少要有一项提供成员来源；由 `include-all` 系列选项自动引入的成员同样算数。

## use-position

规定某个集合的成员插入 `proxies` 列表的具体位置。键是集合名，值是下标。

`0` 放在 `proxies` 首个成员之前；下标大于或等于 `proxies` 长度时放到末尾；负数视为 `0`。未在此列出的集合排在 `proxies` 全部成员之后。该设置只在 `proxies` 非空时起作用。

## url

延迟测试地址。组内成员以及通过 `use` 引入的集合成员都按这个地址进行健康检查。

未配置时，按 `use` 顺序取第一个带有健康检查地址的集合的地址；若都没有，则使用默认地址 `https://www.gstatic.com/generate_204`。

## interval

定时健康检查的周期，单位秒。默认 `0`，即不进行定时测试。

例外是：除 `select` 外，只要组内存在 `proxies` 成员（包括由 `include-all-proxies` 选入的节点），`interval` 为 `0` 或省略时会被设为 `300`。`select` 组若明确填写正整数，也会按该周期测试其成员。

## lazy

默认 `true`，表示惰性测试。开启后，启动时的首轮测试仍会进行；之后只有在 `interval` 时间内近期被使用过的组才会继续按周期测试，长期闲置的组会跳过测试。设为 `false` 则始终按周期测试。

## empty-fallback

组内没有任何成员时使用的回退出站，默认值为 `COMPATIBLE`，不能指向代理组或 `GLOBAL`，只能写节点或内置出站名称。组因成员全部不受支持而变空（或组被标记为拒绝）且没有显式写出该字段时，连接会被直接拒绝；显式配置后才会真正启用这个回退出站。

## timeout

延迟测试的超时时间，单位毫秒。`0` 或省略时使用宿主设置的延迟测试超时，宿主未提供时为 `5000` 毫秒。

## max-failed-times

触发强制重测前允许的连续失败次数。`0` 或省略时取 `5`。在健康检查超时窗口内，经该组转发的连接连续失败达到这个次数，或者被明确拒绝时，组会立即发起一轮强制健康检查。

## disable-udp

是否禁用该组转发 UDP，默认 `false`。对 `load-balance` 组，此字段决定整组是否按支持 UDP 处理；其他类型的 UDP 可用性还取决于实际成员。

## include-all

打开后自动引入全部[出站代理](../proxies/index.md)与全部[代理集合](../proxy-providers/index.md)，默认 `false`。代理和集合分别按名称排序后加入。

等同于同时启用 `include-all-proxies` 和 `include-all-providers`。

## include-all-proxies

自动引入全部[出站代理](../proxies/index.md)，默认 `false`，成员按名称排序。

## include-all-providers

自动引入全部[代理集合](../proxy-providers/index.md)，默认 `false`，按集合名称排序。启用后，显式 `use` 列表会被全部集合的排序结果替换。

## filter

按名称筛选成员，值可以是一个关键词或正则表达式。它用于 `use` 引入的集合节点和 `include-all-proxies` 带来的节点，显式写在 `proxies` 中的成员不会被它剔除。

`filter` 与 `exclude-filter` 中的正则按 Rust `regex` 语义匹配；不支持 `.NET` 专有语法（例如 `(?n)` 选项或 `\cA` 控制字符转义），这类模式会让配置加载失败。

可用 `` ` `` 分隔多个正则；对每个集合，命中结果按各段的先后排列，同一名称只保留一次。若 `filter` 由多段组成，并且参与拼接的来源段超过一个（显式 `proxies` 算一段，每个 `use` 集合也各算一段），全体成员会再按分段顺序统一重排一次：显式 `proxies` 同样参与重排，未命中任何分段者排在末尾。

## exclude-filter

按名称排除成员，可用 `` ` `` 分隔多个正则。它作用于组的全部成员，命中任意一段即被剔除。

## exclude-type

按成员类型排除，多个类型用 `|` 分隔，同样作用于所有成员。

比较的是类型显示名，且忽略大小写：节点如 `Shadowsocks`、`Vmess`、`Http`、`Socks5`，代理组则为 `Selector`、`URLTest`、`Fallback`、`LoadBalance`、`Smart`。

## expected-status

健康检查接受的 HTTP 响应状态码。成员只有在响应状态落入允许范围时才被视为可用；值默认为 `*`，表示不限制状态码。可用 `/` 连接多个状态码或范围，范围写成 `起始-结束`。

例如只接受 200 与 302：

```{.yaml linenums="1"}
expected-status: 200/302
```

或用范围表示 400 至 503：

```{.yaml linenums="1"}
expected-status: 400-503
```

也可以组合多个状态码和范围：

```{.yaml linenums="1"}
expected-status: 200/302/400-503
```

## hidden

默认 `false`。设为 `true` 时，API 返回会把该代理组的 `hidden` 状态标出来，面板可据此隐藏它的展示。

## icon

在 API 返回中为该组附带 `icon` 字段，字符串内容由客户端用来显示组图标。
