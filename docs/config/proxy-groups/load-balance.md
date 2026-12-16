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

把连接分发到组内不同成员，选成员时按 `strategy` 检查健康状态。

## 通用字段

参阅[通用字段](./index.md)。

## strategy

负载均衡策略，默认 `consistent-hashing`。可选值：

* `round-robin`：轮流把请求分配给组内不同的成员。
* `consistent-hashing`：相同目标地址的请求分配给同一个成员；该成员健康检查不可用时改选其他成员（至多换 key 重哈希 5 次，再取首个可用成员），映射随成员健康状态变化，恢复后回到原成员。
* `sticky-sessions`：相同来源地址与目标地址的请求分配给同一个成员，映射缓存 10 分钟过期。无缓存或缓存成员不可用时随机采样候选，至多检查 4 个（可重复）；都不可用时使用并缓存第一个成员，即使其他成员可用。

!!! note
    目标地址为域名时，以其可注册域名为分发依据，如 `a.b.example.com` 取 `example.com`；目标为 IP 时以 IP 为依据。

## hash-key

哈希策略取 key 的方式。仅 `strategy` 为 `consistent-hashing` 或 `sticky-sessions` 时可填，与 `round-robin` 同填时报错。可选值：

* `in-user`：使用入站认证的用户名作为 key，与 [`IN-USER`](../rules/inbound-process.md#in-user) 规则读取的是同一个字段。它不随目标地址变化，同一用户跨多个域名的连接不会中途换成员、换出口 IP。未认证的请求回退到该策略原本的 key。
* 不填写时按目标地址（`consistent-hashing`）或来源地址加目标地址（`sticky-sessions`）取 key。

!!! note ""
    该选项只改变取什么值哈希，不改变哈希后如何选成员。`consistent-hashing` 的映射随成员健康状态变化，`sticky-sessions` 的缓存 10 分钟过期。
