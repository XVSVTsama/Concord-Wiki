# xhttp

=== "xhttp"
    ```{.yaml linenums="1"}
    proxies:
    - name: "xhttp-opts-example"
      type: vless
      server: server
      port: 443
      uuid: uuid
      udp: true
      tls: true
      network: xhttp
      alpn: [h2] # 默认 h2；h3 模式填 [h3]，HTTP/1.1 模式填 [http/1.1]
      # ech-opts: ...
      # reality-opts: ...
      # skip-cert-verify: false
      # name-cert-verify: example.com
      # fingerprint: ...
      # certificate: ...
      # private-key: ...
      servername: xxx.com
      client-fingerprint: chrome
      encryption: ""
      xhttp-opts:
        path: "/"
        host: xxx.com
        # mode: "stream-one" # 可选值 "stream-one"、"stream-up"、"packet-up"
        # headers:
        #   X-Forwarded-For: ""
        # no-grpc-header: false
        # x-padding-bytes: "100-1000"
        # x-padding-obfs-mode: false
        # x-padding-key: x_padding
        # x-padding-header: Referer
        # x-padding-placement: queryInHeader # 可选值 queryInHeader、cookie、header、query
        # x-padding-method: repeat-x # 可选值 repeat-x、tokenish
        # uplink-http-method: POST # 可选值 POST、PUT、PATCH、DELETE
        # session-placement: path # 可选值 path、query、cookie、header
        # session-key: ""
        # session-table: "" # 可选值 ""、"uuid"、"ALPHABET"、"Alphabet"、"BASE36"、"Base62"、"HEX"、"alphabet"、"base36"、"hex"、"number"
        # session-length: "16-32"
        # seq-placement: path # 可选值 path、query、cookie、header
        # seq-key: ""
        # uplink-data-placement: body # 可选值 body、cookie、header
        # uplink-data-key: ""
        # uplink-chunk-size: 0 # 仅 uplink-data-placement 不是 body 时适用
        # sc-max-each-post-bytes: 1000000
        # sc-min-posts-interval-ms: 30
        # reuse-settings: # aka XMUX
        #   max-concurrency: "16-32"
        #   max-connections: "0"
        #   c-max-reuse-times: "0"
        #   h-max-request-times: "600-900"
        #   h-max-reusable-secs: "1800-3000"
        #   h-keep-alive-period: 0
        # download-settings:
        #   ## xhttp part
        #   path: "/"
        #   host: xxx.com
        #   headers:
        #     X-Forwarded-For: ""
        #   reuse-settings: # aka XMUX
        #     max-concurrency: "16-32"
        #     max-connections: "0"
        #     c-max-reuse-times: "0"
        #     h-max-request-times: "600-900"
        #     h-max-reusable-secs: "1800-3000"
        #     h-keep-alive-period: 0
        #   ## proxy part
        #   server: server
        #   port: 443
        #   tls: true
        #   alpn: ...
        #   ech-opts: ...
        #   shadow-tls-opts: ...
        #   jls-opts: ...
        #   reality-opts: ...
        #   skip-cert-verify: false
        #   name-cert-verify: example.com
        #   fingerprint: ...
        #   certificate: ...
        #   private-key: ...
        #   servername: xxx.com
        #   client-fingerprint: chrome
    ```

## xhttp-opts

Эта группа параметров читается только тогда, когда `network` равно `xhttp`.

По умолчанию используется HTTP/2; при `alpn` равном `[h3]` применяется HTTP/3, а при `[http/1.1]` — HTTP/1.1.

### xhttp-opts.path

Путь запроса.

### xhttp-opts.host

Имя хоста для запроса.

### xhttp-opts.mode

Режим передачи: допустимые значения `auto`, `stream-one`, `stream-up`, `packet-up`, по умолчанию `auto`.

### xhttp-opts.headers

Дополнительные заголовки запроса.

### xhttp-opts.no-grpc-header

Определяет, отправлять ли в восходящем потоке для `stream-up` и `stream-one` заголовок `Content-Type: application/grpc`, чтобы маскироваться под gRPC-трафик.

### xhttp-opts.x-padding-bytes

В заголовках запроса клиента по умолчанию есть поле вида `Referer: ...?x_padding=XXX...`. Длина заполнения по умолчанию находится в пределах от 100 до 1000 и выбирается случайно для каждого запроса; сервер проверяет, входит ли она в допустимый диапазон.

### xhttp-opts.x-padding-obfs-mode

Определяет, включать ли обфускацию заполнения; по умолчанию `false` — для совместимости со старым поведением.

### xhttp-opts.x-padding-key

Имя ключа, по которому размещается значение заполнения; его смысл зависит от `x-padding-placement`:

* `queryInHeader`: имя параметра URL-запроса в значении заголовка, указанного в `x-padding-header` (например, `Referer`); например, в `Referer: https://example.com/?x_padding=значение` параметр запроса называется `x_padding`.
* `cookie`: имя cookie.
* `header`: этот способ размещения не использует данное поле, а имя заголовка задаётся в `x-padding-header`.
* `query`: имя параметра запроса в URL запроса.

### xhttp-opts.x-padding-header

Имя заголовка запроса; имеет смысл только когда `x-padding-placement` равен `header` или `queryInHeader`.

### xhttp-opts.x-padding-placement

Где размещается значение заполнения: допустимые значения `queryInHeader`, `cookie`, `header`, `query`; действует только при `x-padding-obfs-mode`, равном `true`.

### xhttp-opts.x-padding-method

Алгоритм генерации значения заполнения:

* `repeat-x`: значение по умолчанию — последовательность из X одинаковых символов.
* `tokenish`: случайный токен Base62.

### xhttp-opts.uplink-http-method

HTTP-метод для отправки восходящих данных; подходит любой метод, поддерживающий тело запроса (например, `PUT`, `PATCH`), если он разрешён CDN.

### xhttp-opts.session-placement

Где размещается ID сессии: допустимые значения `path`, `query`, `cookie`, `header`.

### xhttp-opts.session-key

Имя ключа для ID сессии; не применяется, если местом размещения выбрано `path`.

### xhttp-opts.session-table

Набор символов для генерации ID сессии: допустимые значения `""`, `uuid`, `ALPHABET`, `Alphabet`, `BASE36`, `Base62`, `HEX`, `alphabet`, `base36`, `hex`, `number`.

### xhttp-opts.session-length

Диапазон длины ID сессии. Начальное значение не может быть `0`, а общее пространство ID должно превышать 2,1 млрд; действует только если `session-table` не пуст или равен `uuid`.

### xhttp-opts.seq-placement

Где размещается порядковый номер: допустимые значения `path`, `query`, `cookie`, `header`. Если для `session-placement` выбран `path`, порядковый номер тоже должен находиться в `path`.

### xhttp-opts.seq-key

Имя ключа для порядкового номера; не требуется при размещении в `path`.

### xhttp-opts.uplink-data-placement

Куда помещаются разбитые фрагменты восходящих данных; используется только в режиме `packet-up`, допустимые значения `cookie` или `header`.

### xhttp-opts.uplink-data-key

Базовое имя ключа для фрагментов данных; клиент автоматически разбивает данные на блоки, а сервер отвечает за их сборку.

### xhttp-opts.uplink-chunk-size

Максимальный размер каждого восходящего блока данных в байтах; применяется только если `uplink-data-placement` не равен `body`.

Значение не может быть меньше 64 байт.


* `cookie`: в этом случае по умолчанию 3072 байта
* `header`: в этом случае по умолчанию 4096 байт

Если значение не указано явно, значение по умолчанию выбирается автоматически по `uplink-data-placement`.

### xhttp-opts.sc-max-each-post-bytes

Максимальный объём данных в одном POST-запросе клиента, по умолчанию `1000000` (1 MB).

### xhttp-opts.sc-min-posts-interval-ms

Минимальный интервал между соседними POST-запросами клиента в рамках одного прокси-запроса, по умолчанию `30` миллисекунд.

### xhttp-opts.reuse-settings

Настройки повторного использования соединений (XMUX).

У этой группы параметров нет значений по умолчанию; если её не заполнять, повторное использование соединений не включается и для каждого прокси-запроса открывается новое нижнее соединение.

### xhttp-opts.reuse-settings.max-concurrency

Верхний предел одновременных прокси-запросов в одном нижнем соединении; после достижения этого значения открывается новое соединение.

### xhttp-opts.reuse-settings.max-connections

Общее число нижних соединений, допускаемое одновременно. До достижения этого значения каждый новый запрос использует новое соединение; после — повторно использует существующие.

Этот параметр и `max-concurrency` взаимно исключают друг друга: можно выбрать только один из них.

### xhttp-opts.reuse-settings.c-max-reuse-times

Сколько раз максимум можно повторно использовать одно соединение. После исчерпания лимита новые запросы на него больше не назначаются, и оно закрывается после завершения последнего внутреннего запроса.

### xhttp-opts.reuse-settings.h-max-request-times

Верхний предел суммарного числа запросов, которое может обработать одно соединение. Сам подсчёт неточен, к тому же GET-запросы в Golang автоматически повторяются.

### xhttp-opts.reuse-settings.h-max-reusable-secs

После того как TCP- или QUIC-соединение проживёт больше указанного числа секунд, новые HTTP-запросы на него не назначаются, и оно закрывается после завершения последнего запроса в нём.

### xhttp-opts.reuse-settings.h-keep-alive-period

Интервал отправки keepalive-пакетов при простое соединения H2/H3 в секундах, по умолчанию `0` — используется интервал самого протокола. Это единственный параметр XMUX, который нельзя задать диапазоном и можно задать отрицательным: значение `-1` отключает keepalive при простое.

### xhttp-opts.download-settings

Разделение восходящего и нисходящего потоков: для нисходящего соединения можно задать отдельные сервер и параметры TLS, а незаданные поля наследуют настройки восходящего потока.

Здесь можно переопределить следующие поля:

- `path`
- `host`
- `headers`
- `reuse-settings`
- `server`
- `port`
- `tls`
- `alpn`
- `servername`
- `client-fingerprint`
- `skip-cert-verify`
- `name-cert-verify`
- `fingerprint`
- `certificate`
- `private-key`
- `ech-opts`
- `reality-opts`
- `shadow-tls-opts`
- `jls-opts`

Значения этих полей совпадают со значениями одноимённых полей узла; см. [Конфигурация TLS](../tls.md). Если записать `shadow-tls-opts` как пустое отображение, можно отдельно отключить ShadowTLS для нисходящего потока.
