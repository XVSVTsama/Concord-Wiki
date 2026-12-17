# 入站与进程规则

### DST-PORT

匹配请求目标端口，可为单个端口、`起始-结束` 范围，或以 `/` 分隔的多个端口与范围，如 `80/443`、`1000-2000`。

### SRC-PORT

匹配请求来源端口。

### IN-PORT

匹配[入站端口](../inbound/listeners/index.md#port)。

### IN-TYPE

匹配[入站类型](../inbound/listeners/index.md#type)，可用 `/` 分隔多个类型。

可选值：`HTTP`、`HTTPS`、`SOCKS`、`SOCKS4`、`SOCKS5`、`SHADOWSOCKS`、`SNELL`、`VMESS`、`VLESS`、`REDIR`、`TPROXY`、`TROJAN`、`TUNNEL`、`TUN`、`TUIC`、`HYSTERIA2`、`ANYTLS`、`MIERU`、`SHADOWQUIC`、`INNER`。其中 `SOCKS` 同时匹配 `SOCKS4` 与 `SOCKS5`。

### IN-USER

匹配[入站](../inbound/listeners/index.md)用户名，可用 `/` 分隔多个。

### IN-NAME

匹配[入站名称](../inbound/listeners/index.md#name)，可用 `/` 分隔多个。

### REMATCH-NAME

匹配 [`rematch`](../proxies/rematch.md) 出站写入的名称，区分大小写，可用 `/` 分隔多个。

### PROCESS-PATH

使用完整进程路径匹配，不区分大小写。

### PROCESS-PATH-WILDCARD

使用进程路径通配符匹配，不区分大小写。通配符为 `*` 和 `?`：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-PATH-REGEX

使用进程路径正则表达式匹配，默认不区分大小写。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### PROCESS-NAME

使用进程名匹配，不区分大小写。在 Android 平台可以匹配包名。

### PROCESS-NAME-WILDCARD

使用进程名称通配符匹配，不区分大小写。在 Android 平台可以匹配包名。通配符为 `*` 和 `?`：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-NAME-REGEX

使用进程名称正则表达式匹配，默认不区分大小写。在 Android 平台可以匹配包名。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### UID

匹配 Linux USER ID，可为单个 ID、`起始-结束` 范围，或以 `/` 分隔的多个 ID 与范围，如 `1000-1999`。UID 为 0 时不匹配。

### NETWORK

匹配 `tcp` 或者 `udp`。

### DSCP

匹配 DSCP 标记，取值 0–63，可为单个值、`起始-结束` 范围，或以 `/` 分隔的多个值与范围。DSCP 只在 TProxy UDP 入站时读到。
