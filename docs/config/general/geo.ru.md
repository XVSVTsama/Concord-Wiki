# Данные Geo

## Данные Geo

`GEOIP` читает базу данных формата mmdb в домашнем каталоге; распознаваемые имена файлов — `Country.mmdb`, `geoip.db`, `geoip.metadb` и `GEOIP.metadb`.

`IP-ASN` читает `ASN.mmdb`; `GEOSITE` читает `GeoSite.dat`, также принимается `GEOSITE.dat`.

Базы данных, нужные правилам, но отсутствующие в домашнем каталоге, загружаются по `geox-url`; файлы, уже помещённые в домашний каталог, используются напрямую.

### geo-auto-update

Автоматически обновлять базы данных Geo; по умолчанию `false`.

```{.yaml linenums="1"}
geo-auto-update: false
```

### geo-update-interval

Период автоматического обновления в часах; по умолчанию `24`; значение `0` отключает автоматическое обновление.

```{.yaml linenums="1"}
geo-update-interval: 24
```

### geox-url

Пользовательские адреса загрузки баз данных Geo. `mmdb` соответствует базе GeoIP, `asn` — базе ASN, `geosite` — данным GeoSite. Ниже приведены встроенные значения по умолчанию:

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```
