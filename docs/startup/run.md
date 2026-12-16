# 运行与服务

## 运行

```sh
concord run -c config.yaml
```

`run` 加载配置，打开配置声明的监听：`mixed-port`、`port`、`socks-port`、`redir-port`、`tproxy-port`、`tun`、`listeners`、`tunnels`、`ss-config`、`vmess-config`。

日志按 `log-level` 输出到标准错误。

Ctrl-C 或 SIGTERM 停止运行。`-f` 与 `-c` 等价。

### 选项

| 选项 | 说明 |
|---|---|
| `-c`、`-f`、`--config <文件>` | 要运行的配置文件（默认：主目录下的 `config.yaml`） |
| `-d`、`--directory <目录>` | 主目录（默认：`~/.config/concord`） |
| `--memory-watchdog` | 启用进程内存看门狗 |
| `--memory-limit <字节>` | 以固定内存上限启用看门狗，单位为字节 |
| `--memory-safety-margin <字节>` | 看门狗的安全余量，单位为字节 |
| `--memory-report-only` | 看门狗仅报告，不关闭连接 |
| `-h`、`--help` | 显示选项 |

### `tun`

TUN 需要平台要求的创建设备与修改路由的权限。

## 作为协议服务端运行

`listeners` 声明协议服务端的配置，用同一条命令即作为服务端运行，没有单独模式，也没有单独的服务端包。最小的 Shadowsocks 与 VMess 服务端示例：

```yaml
log-level: info
listeners:
  - name: ss-in
    type: shadowsocks
    port: 8388
    cipher: 2022-blake3-aes-128-gcm
    password: <密码>
  - name: vmess-in
    type: vmess
    port: 10086
    certificate: certs/server.crt
    private-key: certs/server.key
    users:
      - username: alice
        uuid: <uuid>
rules:
  - MATCH,DIRECT
```

### `listen` 与 `allow-lan`

`listen` 默认监听所有地址，`allow-lan` 不收窄具名 listener 的监听范围。

### `certificate`、`private-key`、`ech-key`

三者接受内联 PEM 或主目录内的路径，文件变更时自动监视并重载；越出主目录或经符号链接的路径会被拒绝。

### `IN-NAME`、`IN-USER`、`proxy`、`rule`

规则中可用 `IN-NAME` 匹配连接的 listener、`IN-USER` 匹配其用户；listener 的 `proxy` 或 `rule` 将其连接送往指定节点或子规则。

### 端口绑定

端口绑定失败时记录日志并在下次重载时重试，其余端口照常服务。

1024 以下端口需要平台权限，Linux 上为 `CAP_NET_BIND_SERVICE`。

各服务端类型与字段见[入站](../config/inbound/index.md)。

## 校验配置

只校验、不运行，警告以 JSON 输出：

```sh
concord -t -c config.yaml
```

输出形如 `{"warnings": [{"level", "code", "path", "message"}]}`。

`level` 为 `warning` 表示该项会改变行为，`info` 表示其余提示。

配置无法加载时输出 `{"error": "..."}`，以状态码 1 退出。

`--android` 按 Android 构建的加载方式校验。

无法构建或不受支持的节点单独搁置并给出结构化警告，其余配置照常加载。

## 重载

macOS 与 Linux 上，SIGHUP 重新读取配置。

新配置校验失败时，继续使用原配置，错误记入日志。

## 主目录

主目录（`-d`，默认 `~/.config/concord`）存放：

- `config.yaml`：配置的工作副本，每次启动与重载时被 `-c` 指定的文件替换；
- 代理集合与规则集合缓存；
- Geo 数据。

规则需要的 Geo 文件主目录中缺失时，按配置的 `geox-url` 下载；预先放入的文件按原样使用。
