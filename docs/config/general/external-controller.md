# 外部控制

## external-controller

配置用于通过 RESTful API 控制 Concord 内核的外部控制服务。

独立运行时从配置文件读取本节字段（`external-controller`、`secret`、`external-controller-cors` 以及 `external-ui`、`external-ui-name`）；嵌入 Concord 的应用自行设置控制器地址、密钥与 CORS，且不提供外部 UI，配置文件中的这些字段会被忽略并记录提示。

API 监听地址，默认空，表示不开启监听。

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

启动与 SIGHUP 重载会按配置文件更新控制器地址、密钥、CORS 与外部 UI；通过控制 API 的 `PUT /configs` 重载数据时控制器保持当前位置，外部 UI 目录也保持不变。

### secret

API 访问密钥，默认空。请求需通过 `Authorization: Bearer <secret>` 标头携带该密钥。

```{.yaml linenums="1"}
secret: ""
```

### external-controller-cors

API 的跨域请求（CORS）配置。

`allow-origins` 指定允许调用 API 的浏览器来源，默认 `['*']`，写成空列表时同样按 `*` 处理。`allow-private-network` 控制是否允许私有网络访问，默认 `true`。

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```

### external-ui

独立运行时由控制器的 `/ui/` 路径提供的仪表盘静态文件目录，默认空（不提供）。目录必须位于主目录内（主目录本身也可以，但目录内所有文件都会在没有 `secret` 的情况下可被读取，例如主目录中的 `config.yaml` 及其中的 `secret`）；经过符号链接的目录、已存在但不是目录的路径、以及最终位于主目录之外的目录都会使该配置被拒绝，错误会点名该键和路径。目录尚不存在时配置仍可加载，目录出现后即开始提供。

`GET /ui` 会重定向到 `/ui/`，目录里的文件在 `/ui/` 下直接提供且不要求 `secret`；除 `GET` 以外的方法需要先通过 `secret` 鉴权，通过后返回 405。目录内经过符号链接访问的文件返回 404。目录在启动与 SIGHUP 重载时和控制器、`secret` 一起读取；`PUT /configs` 不会改变它。删除 `external-ui` 后用 SIGHUP 重载会关闭 `/ui/`。不支持 `external-ui-url`，核心不会下载仪表盘文件。

### external-ui-name

可选的相对名称，校验它留在 `external-ui` 目录内；它不改变实际提供的根目录，因此放在 `external-ui/<名称>` 下的仪表盘仍位于 `/ui/<名称>/`。默认空。写绝对路径或包含越出 `external-ui` 的 `..` 时配置会被拒绝。
