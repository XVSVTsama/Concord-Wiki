# dialer-proxy

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... 其余节点字段

- name: "ss2"
  # ... 其余节点字段

proxy-groups:
- name: dialer
  type: select
  proxies:
  - ss2

rules:
  - MATCH,ss1
```

`dialer-proxy` 用来指定节点建立底层连接时借道哪个出口，取值为某个[策略组](../proxy-groups/index.md)或[出站代理](../proxies/index.md)的 `name`。代理集合的节点可通过 `override.dialer-proxy` 统一设置，见[代理集合](../proxy-providers/index.md)。

示例里，`ss1` 的实际连接先由 `ss2` 承载。

访问经 ss1 转发时，链路会按如下方式串联：内核先按 ss1 的目标生成封装，再交由 ss2 包装器经 ss2 送达 ss2 服务端，由其转交 ss1 服务端并最终抵达目标。

## 多跳链

多跳链中，靠后的节点通过 `dialer-proxy` 指向前一跳的出站。

### 链中包含多个 select

链路经过多个 `select` 组时，后一跳的节点通过 `proxy-provider` 的 `override` 统一设置 `dialer-proxy`，指向包含前一跳的策略组：

```{.yaml linenums="1"}
proxies:
  - { name: "proxy1", type: "socks5", server: server, port: 1080 }
  - { name: "proxy2", type: "socks5", server: server, port: 1080 }
proxy-groups:
  - { name: "select1", type: select, proxies: ["proxy1", "proxy2"] }
  - { name: "select2", type: select, use: ["provider1"] }
proxy-providers:
  provider1:
    type: inline
    override:
      dialer-proxy: select1
    payload:
      - { name: "proxy3", type: "socks5", server: server, port: 1080 }
      - { name: "proxy4", type: "socks5", server: server, port: 1080 }
rules:
  - MATCH,select2
```

`hysteria2` 启用 `realm-opts` 时不能同时配置 `dialer-proxy`。
