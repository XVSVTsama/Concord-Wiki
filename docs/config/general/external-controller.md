# 外部控制

## external-controller

外部控制器，可以使用 RESTful API 来控制 Concord 内核，接口见 [API](../../api/clash-rest.md)。

独立运行（`concord run`）时，从配置文件读取本节字段。嵌入 Concord 的应用自行设置这些值。

API 监听地址，默认空（不监听）。

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

### secret

API 的访问密钥，请求以 `Authorization: Bearer <secret>` 携带，默认空。

```{.yaml linenums="1"}
secret: ""
```

### external-controller-cors

API CORS 标头配置。

`allow-origins` 默认 `['*']`，空列表同样按 `*` 处理。`allow-private-network` 默认 `true`。

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```
