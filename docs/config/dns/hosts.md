# hosts

```{.yaml linenums="1"}
hosts:
  '*.example.com': 127.0.0.1
  'alpha.example.com': '::1'
  test.com: [1.1.1.1, 2.2.2.2]
  baidu.com: google.com
  router.lan: lan
```

键支持域名通配：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，完整域名只匹配该域名，`*` 也可位于中间一级，如 `test.*.example.com`。不支持 `.example.com` 写法，该条目会被跳过。

!!! note
    完整的域名优先级高于使用通配符的域名，例如：`foo.example.com` > `*.example.com` > `+.example.com`

值支持字符串/数组：

- 单个 IP 或 IP 数组（可同时包含 IPv4 与 IPv6）
- 单个域名：别名，须为含 `.` 的域名，解析时跟随到目标域名继续查询，域名重定向不支持数组。别名之间不能成环，成环时配置加载失败；映射到自身的条目会被跳过，该域名改走 DNS 解析
- `lan`：本机非回环、非链路本地的接口地址
- `script:<名称>`：由名为该名称的 `dns` 脚本应答；名称未声明时该条目被略过并给出警告

`localhost` 默认映射到 `127.0.0.1`，可用同名条目覆盖。

是否回应配置中的 hosts 由 [`dns.use-hosts`](./index.md#use-hosts) 控制，是否查询系统 hosts 由 [`dns.use-system-hosts`](./index.md#use-system-hosts) 控制。
