---
description: "Concord Mesh：声明本机加入的组网网络，目前支持 Tailscale。"
---

# Mesh {#mesh}

`mesh` 用于声明本机要加入的组网网络。网络加入后，其名称、地址与路由由该网络接管，
并优先于运行模式和路由规则生效。

当前支持以下组网类型：

## mesh.tailscale

以节点身份加入 Tailscale tailnet 或自建控制服务。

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

各类型的字段与运行行为见对应页面。
