# TLS

## tls

`tls` 段中的自定义 CA 证书列表，默认空。

列表项为 PEM 格式的证书文本，这些证书会加入出站 TLS 校验使用的信任根。

字段名可写 `custom-certificates`，也接受拼写变体 `custom-certifactes`；两个键同时出现时内容会合并。

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```
