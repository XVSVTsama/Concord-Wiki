# 域名与 IP 规则

### DOMAIN

匹配完整域名。

### DOMAIN-SUFFIX

匹配域名后缀。

例：`google.com` 匹配 `www.google.com`、`mail.google.com` 和 `google.com`，但不匹配 `content-google.com`。

### DOMAIN-KEYWORD

域名关键字匹配。

### DOMAIN-WILDCARD

通配符匹配，通配符为 `*` 和 `?`：`*` 匹配零个或多个字符，`?` 匹配一个字符。

这里的 `*` 可以跨 `.` 匹配，与规则集合 `domain` 条目中的通配不同。

### DOMAIN-REGEX

域名正则表达式匹配，默认不区分大小写。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### GEOSITE

匹配 GeoSite 数据中指定类别内的域名，如 `GEOSITE,youtube,PROXY`。

类别前加 `!` 取反，如 `GEOSITE,!cn,PROXY`。类别后可加 `@属性`，只取带该属性的条目，如 `GEOSITE,google@ads,PROXY`；可连加多个属性。

### IP-CIDR & IP-CIDR6

匹配目标 IP 地址范围。`IP-CIDR6` 只是 `IP-CIDR` 的别名，两者都接受 IPv4 与 IPv6 网段。

### IP-SUFFIX

匹配目标 IP 后缀范围。

### IP-ASN

匹配目标 IP 所属 ASN，依据 `ASN.mmdb`，该文件尚未加载时不匹配。

### GEOIP

匹配目标 IP 所属国家代码，依据 mmdb 数据。代码前加 `!` 取反，如 `GEOIP,!CN,PROXY`；`LAN` 匹配局域网地址。

### SRC-GEOIP

匹配来源 IP 所属国家代码，同样支持 `!` 取反与 `LAN`。

### SRC-IP-ASN

匹配来源 IP 所属 ASN，依据 `ASN.mmdb`，该文件尚未加载时不匹配。

### SRC-IP-CIDR

匹配来源 IP 地址范围。

### SRC-IP-SUFFIX

匹配来源 IP 后缀范围。
