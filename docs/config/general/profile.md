# 缓存

## profile

两个选项均接受 `true` 或 `false`。

```{.yaml linenums="1"}
profile:
  store-selected: true
  # 储存 API 对策略组的选择，以供下次启动时使用，默认 true
  store-fake-ip: false
  # 储存 fake-ip 映射表，域名再次发生连接时使用原有映射地址，默认 false
```

### profile.store-selected

`profile.store-selected` 默认为 `true`。独立运行时，通过控制 API 修改或清除的策略组选择会同步写入主目录的 `selected.bin`，写入在 API 返回结果之前完成；写入失败会记录日志，但选择仍然生效。

启动或重载时按策略组名称恢复保存的选择，前提是原先选中的节点仍在成员列表中；外部提供方会检查其首个可用列表。新的手动选择或清除操作优先于旧记录。设为 `false` 时，这份选择文件既不会读取也不会写入。

### profile.store-fake-ip

`profile.store-fake-ip` 默认 `false`。启用后，fake-ip 映射保存在主目录的 `fake-ip.cache` 与 `fake-ip6.cache` 中；每个地址池最多保留 65,536 项，存在未保存更改时从首次变更起每 5 分钟整体写回一次，正常退出或重载配置时立即写入。进程被强制终止时，尚未写回的部分可能丢失。
