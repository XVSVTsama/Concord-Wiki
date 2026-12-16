# Конфигурация транспортного уровня

Поле `network` у `vmess`, `vless` и `trojan` выбирает транспортный уровень.

Возможные значения: `tcp` (по умолчанию)/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`. У `trojan` значения `http`/`h2` обрабатываются как `tcp`.

Опции заполняются соответственно в `ws-opts` (общий для `ws` и `httpupgrade`), `http-opts`, `h2-opts`, `grpc-opts` и `xhttp-opts`.

xhttp см. в разделе [xhttp](./transport/xhttp.md).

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

Настройки транспортного уровня `http`; действуют только при транспортном уровне `http`.

### http-opts.method

Метод HTTP-запроса. По умолчанию: `GET`.

### http-opts.path

Список путей HTTP-запроса (массив строк); выбирается случайно.

### http-opts.headers

Заголовки HTTP-запроса; значения — массивы строк.

!!! note
    Транспортный уровень `h2` требует включённого TLS.

## h2-opts

Настройки транспортного уровня `h2`; действуют только при транспортном уровне `h2`.

### h2-opts.host

Список доменных имён хоста (массив строк); при задании клиент выбирает одно случайно, а сервер проверяет его.

### h2-opts.path

Путь HTTP-запроса. По умолчанию: `/`.

## grpc-opts

Настройки транспортного уровня `grpc`; действуют только при транспортном уровне `grpc`.

### grpc-opts.grpc-service-name

Имя сервиса gRPC.

### grpc-opts.grpc-user-agent

User-Agent gRPC.

### grpc-opts.ping-interval

Интервал пакетов-«сердцебиений» gRPC. По умолчанию: `0` секунд (отключено).

### grpc-opts.max-connections

Максимальное число соединений. По умолчанию: `0`. При `0` число соединений динамически меняется по лимиту потоков пира; при значении больше `0` существующие соединения переиспользуются, когда пул достигает этого числа, и `max-streams` в решении не участвует.

### grpc-opts.min-streams

Минимальное число мультиплексированных потоков в соединении перед открытием нового соединения. Участвует только при `max-connections` больше `0`: наименее загруженное соединение переиспользуется, пока число его потоков ниже этого значения.

### grpc-opts.max-streams

Максимальное число мультиплексированных потоков в соединении перед открытием нового соединения. Участвует только при `max-connections`, равном `0`: новое соединение открывается, когда число потоков наименее загруженного соединения достигает этого значения.

## ws-opts

Настройки транспортного уровня `ws`/`httpupgrade`; действуют, когда `network` равен `ws` или `httpupgrade`. `httpupgrade` эквивалентен `ws` плюс `v2ray-http-upgrade: true`.

### ws-opts.path

Путь запроса.

### ws-opts.headers

Заголовки запроса; ключи — имена заголовков, значения — строки. Заголовок `Host` определяет имя хоста рукопожатия.

### ws-opts.max-early-data

Порог длины первого пакета Early Data. По умолчанию: `0`. При значении больше `0` данные первого пакета передаются как base64 (URL-safe, без дополнения) в заголовке, заданном `early-data-header-name`; если заголовок пуст, они дописываются прямо в конец пути запроса.

### ws-opts.early-data-header-name

Имя заголовка запроса, несущего Early Data; если пусто, base64 Early Data дописывается в конец пути запроса.

### ws-opts.v2ray-http-upgrade

Использует рукопожатие HTTP Upgrade вместо обновления WebSocket. По умолчанию отключено.

### ws-opts.v2ray-http-upgrade-fast-open

Включает fast open для HTTP Upgrade: данные отправляются до завершения рукопожатия. По умолчанию отключено.
