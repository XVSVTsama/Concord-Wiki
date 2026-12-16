# 预置代理组

## GLOBAL

`GLOBAL` 是预置的 [select](select.md) 代理组，未在配置中定义同名组时自动生成，成员依次为：

1. `DIRECT`、`REJECT`（启用 Tailscale 组网时还有 `TAILSCALE`）；
2. 配置中的全部出站代理（按配置顺序）；
3. 配置中的全部代理组（按配置顺序）。

`global` 模式下全部连接经 `GLOBAL` 选中的成员出站。面板也常用 `GLOBAL` 内的代理组顺序排序展示。

也可在配置文件中自定义 `GLOBAL`，此时以自定义定义为准。建议写全当前配置的全部代理组（`GLOBAL` 本身除外），以免面板排序缺项。
