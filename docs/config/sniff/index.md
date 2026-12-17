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

是否启用 sniffer，默认关闭。

## force-dns-mapping

将 `redir-host` 类型识别且尚未获取域名的流量加入嗅探候选，默认开启。实际是否嗅探仍受协议、端口、跳过地址和失败缓存限制。

## parse-pure-ip

将目标为纯 IP 且尚未获取域名的流量加入嗅探候选，默认开启。实际是否嗅探仍受协议、端口、跳过地址和失败缓存限制。

## override-destination

是否使用嗅探结果作为实际访问，默认为 true；为 `false` 时只用于规则匹配，连接仍访问原目标。

## sniff

需要嗅探的协议设置，取值 `HTTP`/`TLS`/`QUIC`（大小写不敏感）。

- `ports`：端口列表，支持单端口与端口范围（如 `8080-8880`），不填写或为空时使用协议默认端口（HTTP 为 80，TLS/QUIC 为 443）
- `override-destination`：覆盖全局 `override-destination` 设置，不填写时继承全局值

协议下可以为空，此时使用默认端口与全局 `override-destination`。

## sniffing / port-whitelist

另一种协议与端口写法，仅在 `sniff` 为空时生效。`sniffing` 列出协议，`port-whitelist` 为各协议共用的端口列表（支持单端口与端口范围），不填写或为空时使用各协议默认端口。各协议的 `override-destination` 均取全局值。

```{.yaml linenums="1"}
sniffer:
  enable: true
  sniffing: [HTTP, TLS, QUIC]
  port-whitelist: [80, 443, 8443]
```

## force-domain

强制进行嗅探的域名列表，已知域名命中时也会进入嗅探流程。仍受协议、端口和跳过地址限制；失败缓存不会阻止强制嗅探，结果命中 `skip-domain` 时不采用。

使用域名通配：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，`.example.com` 匹配所有子域名，`*` 也可位于中间一级。也可引入域名集合 `geosite:<集合名>`、`rule-set:<规则集名>`，集合名可用逗号分隔多个。

## skip-domain

跳过嗅探的域名列表；嗅探结果命中时不采用该结果。

## skip-src-address

跳过嗅探的来源 IP 段列表。每项为 IP、CIDR，或 `geoip:<国家缩写>`（`geoip:lan` 表示局域网地址）、`rule-set:<IP 规则集名>`，名称可用逗号分隔多个。

## skip-dst-address

跳过嗅探的目标 IP 段列表。
