# Данные Geo

## Данные Geo

`GEOIP` читает `Country.mmdb` в домашнем каталоге; можно также использовать `geoip.db`, `geoip.metadb` и `GEOIP.metadb`.

`IP-ASN` читает `ASN.mmdb`. `GEOSITE` читает `GeoSite.dat`; можно также использовать `GEOSITE.dat`.

Файлы, нужные правилам, но отсутствующие в домашнем каталоге, загружаются по `geox-url`. Файлы, заранее помещённые в домашний каталог, используются напрямую.

### geo-auto-update

Автоматическое обновление данных Geo. По умолчанию `false`.

Допустимые значения: `true/false`

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

Интервал обновления в часах. По умолчанию `24`. При `0` автоматического обновления нет.

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

Пользовательские адреса загрузки Geo. Значения по умолчанию:

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
