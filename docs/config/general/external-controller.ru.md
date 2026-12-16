# Внешнее управление

## external-controller

Внешний контроллер позволяет управлять ядром Concord через RESTful API; интерфейс см. в разделе [API](../../api/clash-rest.md).

При автономном запуске (`concord run`) поля этого раздела читаются из файла конфигурации. Приложения, встраивающие Concord, задают эти значения сами.

Адрес прослушивания API. По умолчанию пусто (не слушает).

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

### secret

Секрет доступа к API; запросы передают его как `Authorization: Bearer <secret>`. По умолчанию пусто.

```{.yaml linenums="1"}
secret: ""
```

### external-controller-cors

Настройка заголовков CORS для API.

`allow-origins` по умолчанию `['*']`; пустой список также трактуется как `*`. `allow-private-network` по умолчанию `true`.

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```
