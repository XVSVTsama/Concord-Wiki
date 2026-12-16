# <span class="concord-new-title">段与裸行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#sections}

段名不分大小写。

| 位置 | 行的作用 |
|---|---|
| `[rewrite_local]`、`[filter_local]`、`[task_local]` | 各行按其行形产生对应作用 |
| 第一个段之前的裸行 | 四种行形各自产生对应作用 |
| `[mitm]` | `键 = 值` 形式的 MITM 键产生对应作用 |

- 三个 `_local` 段内，过滤规则行位于 `[rewrite_local]` 时仍
  产生过滤作用，其余行形同理；MITM 键行位于裸行或 `[mitm]` 段。
- 第一个段之前的裸行中，四种行形各自产生对应作用；
  其中的 MITM 键见下节。
- `[mitm]` 的作用同 Surge 的 `[MITM]`，键见下节。

其他段的作用同 [Surge 模块](../surge/index.md)。
