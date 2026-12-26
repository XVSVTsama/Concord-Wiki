# Geo Data

## Geo data

`GEOIP` reads an mmdb-format database in the home directory; the recognized file names are `Country.mmdb`, `geoip.db`, `geoip.metadb`, and `GEOIP.metadb`.

`IP-ASN` reads `ASN.mmdb`; `GEOSITE` reads `GeoSite.dat`, and also accepts `GEOSITE.dat`.

Databases needed by rules but missing from the home directory are downloaded according to `geox-url`; files already placed in the home directory are used directly.

### geo-auto-update

Whether to automatically update Geo databases; default `false`.

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

Automatic update period, in hours; default `24`; setting it to `0` disables automatic updates.

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

Custom download URLs for Geo databases. `mmdb` corresponds to the GeoIP database, `asn` to the ASN database, and `geosite` to GeoSite data. The following are the built-in defaults:

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
