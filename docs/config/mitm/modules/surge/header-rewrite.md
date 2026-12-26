# 头部重写 {#header-rewrite}

`[Header Rewrite]` 可在请求发往上游之前或响应交还客户端之前，对 HTTP 头部做增删与替换。

```text
[Header Rewrite]
http-request ^http://example.com header-add DNT 1
http-request ^http://example.com header-del Cookie
http-request ^http://example.com header-replace User-Agent Unknown
http-response ^http://example.com header-replace-regex Date 2022 2023
```

普通行按顺序写出方向、URL 正则、动作、字段名和参数；`header-text-replace` 是例外，它没有字段名，动作后面直接接整段头文本的正则和替换字符串。方向可以省略，此时视为 `http-request`。HTTPS 请求需先开启对应主机的 MITM。

## 动作 {#actions}

| 动作 | 作用 |
| --- | --- |
| `header-add` | 追加一条头部；即使同名头部已经存在也照加 |
| `header-del` | 把指定字段从头部中删除 |
| `header-replace` | 用新值替换字段的现有值；字段不存在时不做任何修改 |
| `header-replace-regex` | 按正则和替换模板改写字段值；字段不存在时不做任何修改 |
| `header-text-replace` | 对整个请求头或响应头文本（含首行请求行或状态行）执行正则替换，因此可改动方法、路径或状态码，但 Host 不随之改变 |

```text
[Header Rewrite]
^http://example.com header-del DNT
^http://example.com header-add DNT 1
```

字段“有就替换、没有就补上”由连续两行的 `header-del` 与 `header-add` 表达，见上方示例。涉及 `Content-Length` 或 `Transfer-Encoding` 的行在解析阶段即被拒绝。
