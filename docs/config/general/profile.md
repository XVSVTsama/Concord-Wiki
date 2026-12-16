# 缓存

## profile

两项可选值均为 `true/false`。

```{.yaml linenums="1"}
profile:
  store-selected: true
  # 储存 API 对策略组的选择，以供下次启动时使用，默认 true
  store-fake-ip: false
  # 储存 fake-ip 映射表，域名再次发生连接时使用原有映射地址，默认 false
```

### profile.store-selected

独立运行时，`store-selected` 的选择写入主目录的 `selected.bin`。写入在控制 API 回复前同步完成。

启动或重载时按组名恢复，所选节点仍为成员时才恢复。设为 `false` 时，既不读也不写选择记录。

### profile.store-fake-ip

`store-fake-ip` 的映射保存在主目录的 `fake-ip.cache` / `fake-ip6.cache`。
