# Конфигурация транспортного уровня

`vmess`, `vless` и `trojan` выбирают транспортный уровень полем `network`.

Допустимые значения: `tcp` (по умолчанию), `ws`, `httpupgrade`, `http`, `h2`, `grpc`, `xhttp`; для `trojan` значения `http` и `h2` обрабатываются как `tcp`.

Параметры каждого транспорта задаются в `ws-opts` (общий для `ws` и `httpupgrade`), `http-opts`, `h2-opts`, `grpc-opts` и `xhttp-opts`.

Полное описание `xhttp` см. в разделе [xhttp](./transport/xhttp.md).

=== "http"
    ```{.yaml linenums="1"}
    proxies:
    - name: "http-opts-example"
      type: xxxxx
      network: http
      http-opts:
        method: "GET"
        path:
        - '/'
        - '/video'
        headers:
          Connection:
          - keep-alive
    ```

=== "h2"
    ```{.yaml linenums="1"}
    proxies:
    - name: "h2-opts-example"
      type: xxxxx
      network: h2
      h2-opts:
        host:
        - example.com
        path: /
    ```

=== "grpc"
    ```{.yaml linenums="1"}
    proxies:
    - name: "grpc-opts-example"
      type: xxxxx
      network: grpc
      grpc-opts:
        grpc-service-name: example
        # grpc-user-agent:
        # ping-interval: 0
        # max-connections: 1
        # min-streams: 0
        # max-streams: 0
    ```
=== "ws"
    ```{.yaml linenums="1"}
    proxies:
    - name: "ws-opts-example"
      type: xxxxx
      network: ws
      ws-opts:
        path: /path
        headers:
          Host: example.com
        max-early-data:
        early-data-header-name:
        v2ray-http-upgrade: false
        v2ray-http-upgrade-fast-open: false
    ```
=== "httpupgrade"
    ```{.yaml linenums="1"}
    proxies:
    - name: "httpupgrade-opts-example"
      type: vless
      server: server
      port: 443
      uuid: uuid
      tls: true
      network: httpupgrade
      ws-opts:
        path: /path
        headers:
          Host: example.com
    ```

## http-opts

Настройки, используемые только при `network: http`.

### http-opts.method

HTTP-метод запроса, по умолчанию `GET`.

### http-opts.path

Список вариантов пути запроса (массив строк); каждый раз один из них выбирается случайно.

### http-opts.headers

Дополнительные HTTP-заголовки запроса; значения — массивы строк.

!!! note
    При использовании транспорта `h2` необходимо также включить TLS.

## h2-opts

Настройки, действующие только при `network: h2`.

### h2-opts.host

Список имён хостов (массив строк). Клиент случайно выбирает одно из них, а сервер по нему проверяет запрос.

### h2-opts.path

Путь HTTP-запроса, по умолчанию `/`.

## grpc-opts

Настройки, действующие только при `network: grpc`.

### grpc-opts.grpc-service-name

Задаёт имя сервиса gRPC.

### grpc-opts.grpc-user-agent

User-Agent для gRPC, используемый при отправке запросов.

### grpc-opts.ping-interval

Интервал отправки heartbeat-пакетов gRPC, по умолчанию `0` секунд, что означает отключение heartbeat.

### grpc-opts.max-connections

Максимальное число соединений в пуле, по умолчанию `0`; в этом случае число соединений динамически меняется в зависимости от предела потоков удалённой стороны. Если задать значение больше `0`, после достижения предела пул только переиспользует существующие соединения, а `max-streams` больше не учитывается.

### grpc-opts.min-streams

Минимальное число мультиплексированных потоков, которое должно вмещать одно соединение перед созданием нового. Учитывается только при `max-connections` больше `0`: если у наименее загруженного соединения потоков меньше этого значения, новый поток использует его.

### grpc-opts.max-streams

Верхний предел числа мультиплексированных потоков в одном соединении перед созданием нового. Учитывается только при `max-connections`, равном `0`: если наименее загруженное соединение достигает этого значения, создаётся новое соединение.

## ws-opts

Параметры для `ws` и `httpupgrade`; действуют, когда `network` равен одному из этих значений. `httpupgrade` эквивалентен `ws` с включённым `v2ray-http-upgrade: true`.

### ws-opts.path

Путь запроса рукопожатия.

### ws-opts.headers

Заголовки запроса рукопожатия: ключ — имя заголовка, значение — строка; заголовок `Host` определяет имя хоста для рукопожатия.

### ws-opts.max-early-data

Порог длины первого пакета для отправки Early Data, по умолчанию `0`. При значении больше `0` первый пакет кодируется в base64 (URL-safe, без заполнения) и помещается в заголовок, указанный в `early-data-header-name`; если этот заголовок пуст, данные дописываются прямо в конец пути запроса.

### ws-opts.early-data-header-name

Имя заголовка запроса для Early Data. Если оставить пустым, содержимое Early Data в base64 дописывается в конец пути запроса.

### ws-opts.v2ray-http-upgrade

Выполняет рукопожатие через HTTP Upgrade вместо процедуры обновления WebSocket; по умолчанию отключено.

### ws-opts.v2ray-http-upgrade-fast-open

Включает fast open для HTTP Upgrade, позволяя отправлять данные ещё до завершения рукопожатия; по умолчанию отключено.
