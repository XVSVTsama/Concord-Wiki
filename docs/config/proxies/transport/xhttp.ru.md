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
      alpn: [h2] # по умолчанию h2; для режима h3 укажите [h3], для режима HTTP/1.1 — [http/1.1]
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
        # mode: "stream-one" # возможные значения "stream-one", "stream-up", "packet-up"
        # headers:
        #   X-Forwarded-For: ""
        # no-grpc-header: false
        # x-padding-bytes: "100-1000"
        # x-padding-obfs-mode: false
        # x-padding-key: x_padding
        # x-padding-header: Referer
        # x-padding-placement: queryInHeader # возможные значения queryInHeader, cookie, header, query
        # x-padding-method: repeat-x # возможные значения repeat-x, tokenish
        # uplink-http-method: POST # возможные значения POST, PUT, PATCH, DELETE
        # session-placement: path # возможные значения path, query, cookie, header
        # session-key: ""
        # session-table: "" # возможные значения "", "uuid", "ALPHABET", "Alphabet", "BASE36", "Base62", "HEX", "alphabet", "base36", "hex", "number"
        # session-length: "16-32"
        # seq-placement: path # возможные значения path, query, cookie, header
        # seq-key: ""
        # uplink-data-placement: body # возможные значения body, cookie, header
        # uplink-data-key: ""
        # uplink-chunk-size: 0 # применимо, только когда uplink-data-placement не равен body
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

Настройки транспортного уровня `xhttp`; действуют только при транспортном уровне `xhttp`.

По умолчанию используется HTTP/2; при `alpn: [h3]` переключается на HTTP/3, при `alpn: [http/1.1]` — на HTTP/1.1.

### xhttp-opts.path

Путь запроса.

### xhttp-opts.host

Имя хоста.

### xhttp-opts.mode

Режим. Возможные значения: `auto`/`stream-one`/`stream-up`/`packet-up`. По умолчанию: `auto`.

### xhttp-opts.headers

Заголовки запроса.

### xhttp-opts.no-grpc-header

Отправляет ли восходящий поток stream-up/one заголовок `Content-Type: application/grpc` для маскировки под gRPC.

### xhttp-opts.x-padding-bytes

По умолчанию заголовки запроса клиента содержат `Referer: ...?x_padding=XXX...`. Длина дополнения по умолчанию 100-1000, случайная при каждом запросе; сервер проверяет, что она в допустимом диапазоне.

### xhttp-opts.x-padding-obfs-mode

Включает обфускацию дополнения. По умолчанию: `false` (для обратной совместимости).

### xhttp-opts.x-padding-key

Имя ключа, хранящего значение дополнения; смысл зависит от `x-padding-placement`:

* `queryInHeader`: имя параметра запроса URL в значении заголовка, заданного `x-padding-header` (например, `Referer`), например `x_padding` в `Referer: https://example.com/?x_padding=<значение дополнения>`
* `cookie`: имя cookie
* `header`: этот параметр не используется; имя заголовка задаётся `x-padding-header`
* `query`: имя параметра запроса в URL запроса

### xhttp-opts.x-padding-header

Имя HTTP-заголовка; имеет значение только при `x-padding-placement` равном `header` или `queryInHeader`.

### xhttp-opts.x-padding-placement

Место размещения значения дополнения. Возможные значения: `queryInHeader`/`cookie`/`header`/`query`. Действует только при `x-padding-obfs-mode` равном `true`.

### xhttp-opts.x-padding-method

Способ генерации значения дополнения.

* `repeat-x`: по умолчанию; длинная последовательность символов X
* `tokenish`: генерирует случайный токен Base62

### xhttp-opts.uplink-http-method

HTTP-метод передачи восходящих данных. Можно использовать любой метод, поддерживающий тело запроса (например, `PUT`, `PATCH`) и разрешённый CDN.

### xhttp-opts.session-placement

Место размещения идентификатора сессии. Возможные значения: `path`/`query`/`cookie`/`header`.

### xhttp-opts.session-key

Имя ключа идентификатора сессии; неприменимо при размещении `path`.

### xhttp-opts.session-table

Таблица символов для генерации идентификатора сессии. Возможные значения: `""`/`uuid`/`ALPHABET`/`Alphabet`/`BASE36`/`Base62`/`HEX`/`alphabet`/`base36`/`hex`/`number`.

### xhttp-opts.session-length

Диапазон длины идентификатора сессии. Начальное значение не может быть `0`, а общее пространство идентификаторов должно быть больше 2,1 миллиарда. Действует только при непустом `session-table` или значении `uuid`.

### xhttp-opts.seq-placement

Место размещения порядкового номера. Возможные значения: `path`/`query`/`cookie`/`header`. Если `session-placement` равен `path`, `seq-placement` тоже должен быть `path`.

### xhttp-opts.seq-key

Имя ключа порядкового номера; неприменимо при размещении `path`.

### xhttp-opts.uplink-data-placement

Место размещения разрезанных фрагментов восходящих данных; только режим `packet-up`. Возможные значения: `cookie`/`header`.

### xhttp-opts.uplink-data-key

Базовое имя ключа, передающего фрагменты данных. Клиент автоматически разрезает блоки данных, сервер собирает их обратно.

### xhttp-opts.uplink-chunk-size

Максимальный размер каждого восходящего блока данных в байтах; применимо только когда `uplink-data-placement` не равен `body`.

Минимум: 64 байта.


* размещение `cookie`: 3072 байта (по умолчанию 3KB)
* размещение `header`: 4096 байт (по умолчанию 4KB)

Если не задано, значение по умолчанию выбирается автоматически по `uplink-data-placement`.

### xhttp-opts.sc-max-each-post-bytes

Максимальный объём данных, который клиент передаёт в каждом POST. По умолчанию: 1000000 (1MB). Должен быть меньше максимума, разрешённого HTTP-посредниками, такими как CDN; сервер также отклоняет POST больше этого значения.

### xhttp-opts.sc-min-posts-interval-ms

Минимальный интервал, с которым клиент инициирует POST в рамках одного прокси-запроса. По умолчанию: 30 миллисекунд.

### xhttp-opts.reuse-settings

Настройки повторного использования соединений (XMUX).

Значения по умолчанию нет. Если не задано, повторное использование соединений не включается, и каждый раз открывается новое базовое соединение.

### xhttp-opts.reuse-settings.max-concurrency

Максимальное число прокси-запросов, одновременно существующих в каждом базовом соединении; при достижении этого значения устанавливается новое соединение.

### xhttp-opts.reuse-settings.max-connections

Максимальное число одновременно существующих соединений. До достижения этого значения каждый новый прокси-запрос открывает новое соединение, после — повторно используются существующие соединения.

Конфликтует с `max-concurrency`; выбирается одно из двух.

### xhttp-opts.reuse-settings.c-max-reuse-times

Максимальное число повторных использований одного соединения. При достижении новые прокси-запросы ему не назначаются, а после закрытия последнего прокси-запроса внутри него оно разрывается.

### xhttp-opts.reuse-settings.h-max-request-times

Максимальное суммарное число запросов, которое может обслужить одно соединение. Этот подсчёт нестрогий, а GET-запросы Golang автоматически повторяются.

### xhttp-opts.reuse-settings.h-max-reusable-secs

После того как TCP/QUIC-соединение просуществовало это время, новые HTTP-запросы ему не назначаются, а после закрытия последнего HTTP-запроса внутри него оно разрывается.

### xhttp-opts.reuse-settings.h-keep-alive-period

Интервал в секундах отправки пакетов поддержания активности при простое H2/H3-соединения. По умолчанию: `0` (интервал по умолчанию протокола). Единственный параметр XMUX, не принимающий диапазон и принимающий отрицательные числа; `-1` отключает пакеты поддержания активности при простое.

### xhttp-opts.download-settings

Настройки разделения восходящего и нисходящего потоков. Нисходящее соединение использует независимые сервер и конфигурацию TLS; незаполненные параметры наследуют параметры восходящего потока.

Переопределяемые поля:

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

Смысл тот же, что у одноимённых полей узла; см. [Конфигурация TLS](../tls.md). Задание `shadow-tls-opts` пустым отображением отдельно отключает ShadowTLS для нисходящего потока.
