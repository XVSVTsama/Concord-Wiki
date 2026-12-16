# Geo 数据

## Geo 数据

`GEOIP` 读取主目录的 `Country.mmdb`，也可使用 `geoip.db`、`geoip.metadb`、`GEOIP.metadb`。

`IP-ASN` 读取 `ASN.mmdb`。`GEOSITE` 读取 `GeoSite.dat`，也可使用 `GEOSITE.dat`。

规则需要而主目录缺少的文件，会按 `geox-url` 下载。预先放入主目录的文件直接使用。

### geo-auto-update

自动更新 Geo 数据，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

更新间隔，单位为小时，默认 `24`。填 `0` 时不自动更新。

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

自定 Geo 下载地址，默认值如下：

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
