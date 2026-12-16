# Geo Data

## Geo data

`GEOIP` reads `Country.mmdb` in the home directory; `geoip.db`, `geoip.metadb`, and `GEOIP.metadb` can also be used.

`IP-ASN` reads `ASN.mmdb`. `GEOSITE` reads `GeoSite.dat`; `GEOSITE.dat` can also be used.

Files required by rules but missing from the home directory are downloaded according to `geox-url`. Files placed in the home directory beforehand are used directly.

### geo-auto-update

Automatically update Geo data. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

Update interval in hours. Default `24`. With `0`, there is no automatic update.

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

Custom Geo download URLs. The defaults are:

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
