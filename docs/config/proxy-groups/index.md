---
description: "Concord 代理组通用字段：select、url-test、fallback、load-balance 与 smart 五种选路组的成员与健康检查选项。"
---

# 通用字段

代理组把多个节点或其他代理组组织成一个出站，按类型选择成员，共五种：

* [select](select.md)：手动选择成员。
* [url-test](url-test.md)：选择延迟最低的成员。
* [fallback](fallback.md)：按顺序选择第一个可用成员。
* [load-balance](load-balance.md)：在成员间分发连接。
* [smart](smart.md)：结合延迟测试与近期连接表现选择成员。

另有[预置代理组](built-in.md) `GLOBAL`。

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

各类型另有专属字段，见各类型页面：`select` 的 `default-selected`，`url-test` 的 `tolerance`，`load-balance` 的 `strategy` 与 `hash-key`，`smart` 的 `tolerance` 与 `policy-priority`。

## name

必须，代理组的名字。不可与已有节点或其他代理组重名，也不可为 `DIRECT`、`REJECT` 等内置名称。`GLOBAL` 除外，见[预置代理组](built-in.md)。

!!! note
    如有特殊符号，应当使用引号将其包裹。

## type

必须，代理组的类型，可选 `select` / `url-test` / `fallback` / `load-balance` / `smart`。

## proxies

成员列表，可引入[出站代理](../proxies/index.md)、[内置出站](../proxies/built-in.md)（如 `DIRECT`、`REJECT`）或其他代理组。

代理组之间不可循环引用。填写不存在的名称时配置加载失败。

## use

引入[代理集合](../proxy-providers/index.md)的名称列表，集合节点按集合内顺序成为成员。只能填写集合名称，填代理组名称或不存在的集合时配置加载失败。

`proxies` 与 `use` 至少填写一项，`include-all` 系列引入的成员也计入。

## use-position

指定集合成员插入 `proxies` 列表的位置。键为集合名称，值为插入下标。

`0` 表示排在 `proxies` 第一个成员之前。大于等于 `proxies` 长度时排在末尾，负数按 `0` 处理。未列出的集合排在 `proxies` 之后。仅在 `proxies` 非空时生效。

## url

健康检查测试地址。组内成员按此地址测试延迟与可用性，经 `use` 引入的集合成员也参与测试。

不填写时依次取所引入集合的健康检查地址、默认地址 `https://www.gstatic.com/generate_204`。

## interval

健康检查间隔，单位为秒，默认 `0`，不进行定时测试。

`select` 以外的类型有 `proxies` 成员（含 `include-all-proxies` 引入）时，`interval` 为 `0` 或不填写则间隔为 `300`。`select` 填写后按该间隔测试 `proxies` 成员。

## lazy

懒惰状态，默认为 `true`，未使用到当前代理组时不进行测试。

## empty-fallback

组内没有成员时的回退出站，默认为 `COMPATIBLE`。只能填写节点或内置出站名称，不能填写代理组，也不能填写 `GLOBAL`。填写不存在的名称时配置加载失败。

## timeout

健康检查超时时间，单位为毫秒。`0` 或不填写时为 `5000`。

## max-failed-times

最大失败次数，`0` 或不填写时为 `5`。

组内连接在测试超时窗口内连续失败达到该次数，或被明确拒绝时，触发一次强制健康检查。

## disable-udp

禁用该代理组的 UDP，默认 `false`。`load-balance` 组以此决定整个组的 UDP 可用性。其他类型还取决于成员本身是否支持 UDP。

## include-all

引入所有[出站代理](../proxies/index.md)以及所有[代理集合](../proxy-providers/index.md)，默认 `false`。出站代理与代理集合各自按名称排序。

等价于同时开启 `include-all-proxies` 与 `include-all-providers`。

!!! info ""
    引入不包含代理组，可在 [proxies](#proxies) 中引入其他代理组。

## include-all-proxies

引入所有[出站代理](../proxies/index.md)，默认 `false`，顺序按名称排序。

!!! info ""
    引入不包含代理组，可在 [proxies](#proxies) 中引入其他代理组。

## include-all-providers

引入所有[代理集合](../proxy-providers/index.md)，默认 `false`，顺序按名称排序。开启后 `use` 的内容被全部集合取代。

## filter

筛选名称满足关键词或[正则表达式](https://github.com/ziishaned/learn-regex/blob/master/translations/README-cn.md)的成员。仅作用于 `use` 引入的集合成员与 `include-all-proxies` 引入的节点。

可用 `` ` `` 分隔多个正则。成员按分段顺序分组排列，同一成员只出现一次。

## exclude-filter

排除名称满足关键词或正则表达式的成员，写法同 `filter`，可用 `` ` `` 分隔多个正则，作用于全部成员。

## exclude-type

按成员类型排除，不支持正则表达式，以 `|` 分隔多个类型，作用于全部成员。

比较成员的类型显示名，不区分大小写。如 `Shadowsocks`、`Vmess`、`Http`、`Socks5`。代理组为 `Selector`、`URLTest`、`Fallback`、`LoadBalance`、`Smart`。
支持类型请参阅源码中的[类型显示名定义](https://github.com/concord-net/concord/blob/62ba5f98e7de41dc517dc0166fa4b15f241a26c4/crates/common/src/outbound.rs#L53-L85)。

## expected-status

健康检查时期望的 HTTP 响应状态码。只有响应状态码与期望一致时才认为成员可用。默认为 `*`，表示对响应状态不做要求。

### 写法

可使用 `/` 或 `,` 匹配多个状态码，使用 `-` 匹配状态范围，可混合书写。

#### 示例

匹配 200 和 302 状态码

```{.yaml linenums="1"}
expected-status: 200/302
```

匹配 400 到 503 状态码

```{.yaml linenums="1"}
expected-status: 400-503
```

匹配 200 和 302 以及 400 到 503 状态码

```{.yaml linenums="1"}
expected-status: 200/302/400-503
```

## hidden

在 API 返回中标记 `hidden` 状态，隐藏该代理组的展示，默认 `false`。需要使用 API 的前端适配。

## icon

在 API 返回中附带 `icon` 字符串，在该代理组处显示。需要使用 API 的前端适配。
