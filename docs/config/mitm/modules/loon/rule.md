# <span class="concord-new-title">[Rule]</span> 与 <span class="concord-new-title">[Remote Rule]</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule-remote-rule}

`[Rule]` 的基本写法同 Surge。Loon 的另外两种写法为：

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- 第三段写选项或留空的行，策略为 `DIRECT`。
- 整行写 `<规则集 URL>,<策略>[,选项…]`，引用一个远程规则集。

`[Remote Rule]` 一行一个远程规则集：

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

| 部分 | 取值 | 缺省 |
|---|---|---|
| URL | 规则集地址，必填，写在行首 | — |
| 策略 | 策略名，可写位置参数或 `policy=<策略>` | `DIRECT` |
| `tag` | 文本，名称 | 无 |
| `enabled` | `false` | 启用 |

`enabled=false` 的行不启用。
