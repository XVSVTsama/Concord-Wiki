# hosts

```{.yaml linenums="1"}
hosts:
  '*.example.com': 127.0.0.1
  'alpha.example.com': '::1'
  test.com: [1.1.1.1, 2.2.2.2]
  baidu.com: google.com
  router.lan: lan
```

键支持域名通配写法：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，完整域名只匹配自身，`*` 也可以出现在中间位置，例如 `test.*.example.com`。

!!! note
    完整域名的优先级高于通配写法，例如 `foo.example.com` 高于 `*.example.com`，后者又高于 `+.example.com`。

值可以是字符串或数组，支持以下形式：

- 单个 IP，或由多个 IP 组成的数组（可同时包含 IPv4 与 IPv6）。
- 单个域名：表示别名，目标域名必须至少包含一个点；解析时会继续跟随到目标域名查询，别名之间不能成环。映射到自身的条目会被跳过并给出提示，该域名仍正常走 DNS 解析。
- `lan`：使用本机所有非回环、非链路本地的接口地址。
- `script:<名称>`：由同名的 `dns` 脚本应答；如果配置里没有这个脚本，该条目会被警告并忽略。

`localhost` 默认指向 `127.0.0.1`，可以通过写入同名条目覆盖。

`hosts` 的查询行为：

- A/AAAA 查询遇到别名时，在 `hosts` 表内继续跟随别名链；链尾是 IP 时直接用该 IP 应答，不附带 CNAME。
- 链尾不在表中时，改为查询最终目标，并在应答中附上从原名称指向最终目标的 CNAME，不再继续查询 `hosts`。
- CNAME 查询只命中别名条目，只返回 CNAME 记录，不查询目标地址。
- A/AAAA 查询命中条目但地址族不匹配时，返回空应答，不继续向上游查询。
- 内部解析遇到指向表外的别名时，保持按原名称查询，不改查别名目标。

是否在 DNS 应答中使用这里的 `hosts` 由 [`dns.use-hosts`](./index.md#use-hosts) 控制，是否读取系统 hosts 文件由 [`dns.use-system-hosts`](./index.md#use-system-hosts) 控制。
