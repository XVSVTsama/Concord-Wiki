# 规则 {#rule-remote-rule}

`[Rule]` 行沿用 Surge 的规则类型与匹配方式，用匹配结果确定连接或请求使用的策略。策略段可以省略（省略时是 `DIRECT`），也可写 `DIRECT`、内置 `REJECT` 系列，或交给 `module-policy` 映射的具名策略；未映射的具名策略按同名出站处理。插件规则整体排在配置自身规则之前，同批规则保持文件里的顺序；目标是域名时先尝试域名规则，未命中且下一条是 IP 类规则时才触发 DNS 解析。

### DOMAIN-SUFFIX,example.com,no-resolve {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

行的结构是 `类型,载荷[,策略][,选项…]`。第三段如果写 `no-resolve`、`extended-matching`、`pre-matching`、`requires-resolve` 之一，会被当成选项而不是策略名，此时策略按 `DIRECT` 处理；写成其他名字才视为策略，选项接在策略后面。完全省略第三段同样按 `DIRECT`。

### https://cdn.test/rules.txt,Proxy {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

第一段直接写 http(s) URL 时，这一行引用远程规则集，URL 必填；第二段可写策略名（省略为 `DIRECT`），之后可接选项。同行写 `tag=…` 不会被使用；规则集在内部使用根据 URL 计算的名字。

### DIRECT {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

不写策略时，命中目标的连接使用内置 `DIRECT`；无论普通规则还是直接写 URL 的规则集行，都是这个缺省。

### update-interval {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy,no-resolve
```

`update-interval` 以秒指定 URL 规则集的更新间隔。写负数按不自动更新处理（记录为 0），省略时由宿主决定默认值。同行写 `no-resolve` 时，该选项记录到规则上，表示命中时不触发 DNS 解析。
