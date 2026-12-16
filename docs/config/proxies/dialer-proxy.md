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

指定当前 `proxies` 通过 `dialer-proxy` 建立网络连接。值可以为[策略组](../proxy-groups/index.md)/[出站代理](../proxies/index.md)的 `name`。

上述示例中，ss1 通过 ss2 建立连接。

当通过 ss1 代理时，就组成了一条 `內核 ---ss1--> ss2包裝器 ===ss2==> ss2服務端 ---ss1--> ss1服務端 --> 目标` 的代理链

## 常见实例

### 通过订阅节点中转自己的 VPS 落地

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... 其余节点字段

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"

proxy-groups:
- name: dialer
  type: select
  use:
  - provider1

rules:
  - MATCH,ss1
```


### 通过特定 socks 连接订阅节点

```{.yaml linenums="1"}
proxies:
- { name: "socks1", type: "socks5", server: server, port: 1080 }

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"
    override:
      dialer-proxy: socks1

proxy-groups:
- name: select1
  type: select
  use:
  - provider1

rules:
  - MATCH,select1
```


## 多跳链

多跳链通过给后一跳节点设置 `dialer-proxy` 组成。

### 链中包含多个 select

组成「先经 select1、再经 select2」的两跳链时，将第二跳节点定义到 proxy-provider 中。通过 override 给该 provider 中所有 proxy 设置 `dialer-proxy`，指向第一跳的组：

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

!!! note
    `hysteria2` 节点启用 `realm-opts` 时不能同时设置 `dialer-proxy`。
