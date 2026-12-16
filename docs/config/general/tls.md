# TLS

## tls

`tls` 段的自定义 CA 证书列表，默认空。

证书并入出站 TLS 校验的信任根。每项为 PEM 证书文本。

字段名 `custom-certificates` 与拼写变体 `custom-certifactes` 均可使用。两者同时出现时合并。

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```
