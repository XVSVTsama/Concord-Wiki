# Load-balance

```{.yaml linenums="1"}
proxy-groups:
- name: "load-balance"
  type: load-balance
  proxies:
  - ss1
  - ss2
  - vmess1
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # lazy: true
  # strategy: consistent-hashing
  # hash-key: in-user
```

把连接分给组内不同成员。选择成员之前，会依据 `strategy` 检查候选项的健康状态。

## 通用字段

其余通用选项见[通用字段](./index.md)。

## strategy

分发策略，默认 `consistent-hashing`，支持以下值：

* `round-robin`：按顺序循环使用可用成员，从上次选中的下一个位置开始找，跳过健康检查不可用的成员；一个可用成员都没有时使用第 1 个成员。
* `consistent-hashing`：同一个 key 的请求落到固定成员。目标对应的成员不健康时，会以递增后的 key 重新计算，最多尝试 5 次；仍然没有可用结果，就取第一个可用成员，均不可用时取第 1 个成员。成员健康状态变化会改变映射，但恢复健康后会回到原来的成员。
* `sticky-sessions`：以来源 IP 与目标地址为 key，同一来源 IP 到同一目标的连接固定使用缓存中的成员；缓存写入 10 分钟后过期，命中不会延长有效期。没有缓存，或缓存的成员不健康时，会随机挑选并检查候选，最多检查 4 个（候选可能重复）。如果这些候选都不健康，就改用组内第 1 个成员并将其写入缓存，即使还有其他可用成员。

!!! note
    分发依据不是完整主机名：目标为域名时取可注册域名（例如 `a.b.example.com` 按 `example.com`），目标为 IP 时直接取该 IP。端口不参与 key 的计算。

## hash-key

哈希策略计算 key 时使用的字段。`strategy` 为 `consistent-hashing` 或 `sticky-sessions` 时可以填写，与 `round-robin` 同时出现会导致加载失败。目前可取的值只有：

* `in-user`：使用入站认证的用户名作为 key，和 [`IN-USER`](../rules/index.md#in-user) 规则读取的是同一个字段。这样同一用户访问不同域名时也不会中途换成员或换出口 IP。对于没有用户名的连接，仍按该策略原本的 key 计算。
* 省略时，`consistent-hashing` 使用目标地址作 key，`sticky-sessions` 使用来源地址加目标地址。

!!! note ""
    这个字段只影响哈希输入，不改变选成员的规则：`consistent-hashing` 仍按健康状态调整映射，`sticky-sessions` 仍缓存 10 分钟。
