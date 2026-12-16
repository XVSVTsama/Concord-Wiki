# hosts

```{.yaml linenums="1"}
hosts:
  '*.example.com': 127.0.0.1
  'alpha.example.com': '::1'
  test.com: [1.1.1.1, 2.2.2.2]
  baidu.com: google.com
  router.lan: lan
```

键支持域名通配：

- `*.example.com`：匹配一级子域名，如 `www.example.com`，不匹配 `example.com` 本身及多级子域名。
- `+.example.com`：匹配 `example.com` 本身及所有子域名。
- 完整域名：只匹配该域名。

优先级：完整域名高于 `*.` 通配，`*.` 通配高于 `+.` 通配，例如 `foo.example.com` > `*.example.com` > `+.example.com`。

值支持以下写法：

- 单个 IP：该域名解析为此 IP。
- IP 数组：该域名解析为数组中的 IP，可同时包含 IPv4 与 IPv6。
- 单个域名：别名，解析时跟随到目标域名继续查询；别名只能写单个域名。别名之间不能成环，成环时配置加载失败；映射到自身的条目会被跳过，该域名改走 DNS 解析。
- `lan`：本机非回环、非链路本地的接口地址。
- `script:<名称>`：由名为该名称的 `dns` 脚本应答该域名；名称未声明时该条目被略过并给出警告。

`localhost` 默认映射到 `127.0.0.1`，可用同名条目覆盖。

hosts 是否参与 DNS 服务应答由 [`dns.use-hosts`](./index.md#use-hosts) 控制；系统 hosts 文件是否参与查询由 [`dns.use-system-hosts`](./index.md#use-system-hosts) 控制。
