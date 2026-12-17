---
description: "Concord Mesh：声明本机加入的组网网络，目前支持 Tailscale。"
---

# <span class="concord-new-title">Mesh</span> <span class="concord-new-badge">✦ Concord 架构</span> {#mesh}

`mesh` 声明本机加入的组网网络。加入后，该网络的名称、地址与路由由其接管，
优先于运行模式与路由规则判断。

目前只有一种组网类型：

## mesh.tailscale

以节点身份加入 Tailscale tailnet 或自建控制服务

[Tailscale](tailscale.md)

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
    inbound:
      tcp: [8080]
      udp: [41641]
```

各类型的字段与行为见对应页面。
