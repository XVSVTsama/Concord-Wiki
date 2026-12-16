# Inbound and Process Rules

### DST-PORT

Matches the request's target port: a single port, a `start-end` range, or multiple ports and ranges separated by `/`, such as `80/443` and `1000-2000`.

### SRC-PORT

Matches the request's source port.

### IN-PORT

Matches the [inbound port](../inbound/listeners/index.md#port).

### IN-TYPE

Matches the [inbound type](../inbound/listeners/index.md#type); multiple types can be separated by `/`.

Allowed values: `HTTP`, `HTTPS`, `SOCKS`, `SOCKS4`, `SOCKS5`, `SHADOWSOCKS`, `SNELL`, `VMESS`, `VLESS`, `REDIR`, `TPROXY`, `TROJAN`, `TUNNEL`, `TUN`, `TUIC`, `HYSTERIA2`, `ANYTLS`, `MIERU`, `SUDOKU`, `TRUSTTUNNEL`, `SHADOWQUIC`, `INNER`. `SOCKS` matches both `SOCKS4` and `SOCKS5`.

### IN-USER

Matches the [inbound](../inbound/listeners/index.md) username; multiple names can be separated by `/`.

### IN-NAME

Matches the [inbound name](../inbound/listeners/index.md#name); multiple names can be separated by `/`.

### REMATCH-NAME

Matches the name written by the [`rematch`](../proxies/rematch.md) outbound; case-sensitive, and multiple names can be separated by `/`.

### PROCESS-PATH

Matches by full process path; case-insensitive.

### PROCESS-PATH-WILDCARD

Matches by process path wildcard; case-insensitive. Only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

### PROCESS-PATH-REGEX

Matches by process path regular expression. The regex may contain commas; the target is taken from after the last comma.

### PROCESS-NAME

Matches by process name; case-insensitive. On Android it can match package names.

### PROCESS-NAME-WILDCARD

Matches by process name wildcard; case-insensitive. On Android it can match package names. Only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

### PROCESS-NAME-REGEX

Matches by process name regular expression; on Android it can match package names. The regex may contain commas; the target is taken from after the last comma.

### UID

Matches a Linux USER ID: a single ID, a `start-end` range, or multiple IDs and ranges separated by `/`, such as `1000-1999`. A UID of 0 does not match.

### NETWORK

Matches `tcp` or `udp`.

### DSCP

Matches the DSCP mark, with values 0–63: a single value, a `start-end` range, or multiple values and ranges separated by `/`. DSCP is read only on TProxy UDP inbounds.
