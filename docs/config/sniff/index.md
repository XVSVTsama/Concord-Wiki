# 域名嗅探

```{.yaml linenums="1"}
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  force-domain:
    - +.v2ex.com
  skip-domain:
    - Mijia Cloud
  skip-src-address:
    - 192.168.0.3/32
  skip-dst-address:
    - 192.168.0.3/32
```

## enable

是否启用域名嗅探，默认关闭。

## force-dns-mapping

控制 `redir-host` 模式的连接是否加入常规嗅探候选，默认开启。即使开启，是否实际嗅探仍受协议、端口、跳过地址和失败缓存限制。

## parse-pure-ip

控制目标为纯 IP 且还没有域名的连接是否加入常规嗅探候选，默认开启。是否实际嗅探仍受协议、端口、跳过地址和失败缓存限制。

## override-destination

嗅探得到的域名是否用于替换实际访问目标，默认 `true`；设为 `false` 时仅用于规则匹配，连接仍访问原目标。

## sniff

配置各协议的嗅探行为，协议名可取 `HTTP`、`TLS`、`QUIC`，不区分大小写。

- `ports`：端口列表，支持单个端口与端口范围（例如 `8080-8880`）；省略或为空时使用协议默认端口（HTTP 为 80，TLS/QUIC 为 443）。
- `override-destination`：覆盖全局 `override-destination`；省略时继承全局值。

协议项本身可以为空，此时使用该协议的默认端口并继承全局 `override-destination`。

## sniffing

另一种协议写法，只在 `sniff` 为空时生效：由 `sniffing` 列出协议，各协议的 `override-destination` 都使用全局值。

## port-whitelist

所有协议共用的端口列表（支持单个端口与端口范围）；省略或为空时各协议使用自己的默认端口。该项仅在 `sniff` 为空时生效。

```{.yaml linenums="1"}
sniffer:
  enable: true
  sniffing: [HTTP, TLS, QUIC]
  port-whitelist: [80, 443, 8443]
```

## force-domain

强制进行嗅探的域名列表。连接已经带有域名时，只要命中该列表仍会进入嗅探流程；是否执行仍受协议、端口和跳过地址限制。嗅探失败缓存不会阻止强制嗅探，但如果嗅探结果命中 `skip-domain`，结果不会被采用。

支持域名通配：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，`.example.com` 匹配所有子域名，`*` 也可以出现在中间位置。还可以写入 `geosite:<集合名>` 与 `rule-set:<规则集名>`，集合名可用逗号分隔多个。

## skip-domain

嗅探结果命中这里列出的域名时不会采用该结果。

## skip-src-address

跳过嗅探的来源 IP 配置。每项可为 IP、CIDR，或 `geoip:<国家缩写>`（`geoip:lan` 表示局域网地址）、`rule-set:<IP 规则集名>`；名称可用逗号分隔多个。

## skip-dst-address

跳过嗅探的目标 IP 配置，支持的写法与 `skip-src-address` 相同。
