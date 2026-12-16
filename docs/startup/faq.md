# 常见问题

## 配置校验的警告怎么看

运行 `concord -t -c config.yaml`，警告以 JSON 输出。`level` 为 `warning` 表示该项会改变行为，`info` 表示其余提示；配置无法加载时输出 `{"error": "..."}` 并以状态码 1 退出。详见[运行与服务](run.md)。

## 某个节点没有生效

无法构建或不受支持的节点单独搁置并给出结构化警告，其余配置照常加载。用 `concord -t` 查看警告，定位被搁置的节点与原因。

## 改了主目录里的 config.yaml 不生效

主目录中的 `config.yaml` 是工作副本，每次启动与重载时被 `-c` 指定的文件替换。请编辑 `-c` 文件本身，不要编辑工作副本。

## Geo 数据从哪里来

规则需要的 Geo 文件主目录中缺失时，按配置的 `geox-url` 下载，默认指向 `MetaCubeX/meta-rules-dat` 的发布。预先放入主目录的文件按原样使用。

## macOS 提示无法打开或已损坏

二进制未签名，macOS 构建未经公证；经浏览器下载的文件带隔离属性，Gatekeeper 会在首次运行时阻止。先按[安装](install.md)校验 SHA256，再移除隔离属性：

```sh
xattr -d com.apple.quarantine <文件>
```

## 启用 mesh.tailscale 后缺少库

使用 `mesh.tailscale` 需要与可执行文件同目录的 Tailscale 库。下载压缩包形式（附带该库），解压后保持库与可执行文件同目录；单独的可执行文件不附带。源码构建时缺 Go 或 C 编译器也会使 Concord 在无 Tailscale 的情况下运行，见[安装](install.md)。

## 端口绑定失败

绑定失败的端口记录日志并在下次重载时重试，其余端口照常服务。1024 以下端口需要平台权限，Linux 上为 `CAP_NET_BIND_SERVICE`；TUN 需要创建设备与修改路由的权限。

## 重载后配置没有更新

SIGHUP 重载只在 macOS 与 Linux 上可用。新配置校验失败时继续使用原配置，错误记入日志；先用 `concord -t` 校验再重载。

## 面板连不上

确认配置已设置 `external-controller`，面板填写的地址与 `secret` 与配置一致。见[客户端与面板](clients.md)。
