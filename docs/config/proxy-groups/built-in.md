# 预置代理组

## GLOBAL

`GLOBAL` 是一个自动提供的 [select](select.md) 类型代理组。只要配置文件里没有定义同名组，它就会生成，成员按以下顺序组成：

1. `DIRECT`、`REJECT`；启用了 Tailscale 组网时，`TAILSCALE` 也排在这里。
2. 配置中定义的全部出站代理，保持配置顺序。
3. 配置中定义的全部代理组，保持配置顺序。

在 `global` 模式中，所有连接都从 `GLOBAL` 当前选中的成员出去。面板通常也借助 `GLOBAL` 的成员顺序来排列各代理组。

配置中定义 `GLOBAL` 后使用配置中的定义，不再生成默认组。

## 内置出站

下面这些名称不用在 `proxies` 里定义，可以直接作为代理组成员，具体行为见[预置出站](../proxies/built-in.md)：

`DIRECT`、`REJECT`、`REJECT-DROP`、`PASS`、`PASS-RULE`、`COMPATIBLE`，以及 `REJECT` 的一组变体：`REJECT-NO-DROP`、`REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、`REJECT-200`、`REJECT-VIDEO`。

开启 `mesh.tailscale` 后还会多出 `TAILSCALE`。
