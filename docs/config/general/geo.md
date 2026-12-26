# Geo 数据

## Geo 数据

`GEOIP` 读取主目录中的 mmdb 格式数据库，可识别的文件名为 `Country.mmdb`、`geoip.db`、`geoip.metadb`、`GEOIP.metadb`。

`IP-ASN` 读取 `ASN.mmdb`；`GEOSITE` 读取 `GeoSite.dat`，也接受 `GEOSITE.dat`。

规则需要而主目录缺失的数据库会按 `geox-url` 下载；已经放在主目录中的文件会直接使用。

### geo-auto-update

是否自动更新 Geo 数据库，默认 `false`。

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

自动更新周期，单位为小时，默认 `24`；设为 `0` 时不启用自动更新。

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

自定义 Geo 数据库的下载地址。`mmdb` 对应 GeoIP 数据库，`asn` 对应 ASN 数据库，`geosite` 对应 GeoSite 数据。以下为内置默认值：

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
