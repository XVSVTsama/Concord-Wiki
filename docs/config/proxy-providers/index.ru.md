# Провайдеры прокси

Провайдер прокси загружает узлы из локального файла, удалённого URL или встроенного `payload`, чтобы [группы прокси](../proxy-groups/index.md) могли ссылаться на него через `use` или `include-all`. Формат файла или скачанного содержимого см. в разделе [Содержимое файла](content.md).

```{.yaml linenums="1"}
proxy-providers:
  provider1:
    type: http
    url: "https://example.com/subscription"
    path: ./proxy_providers/provider1.yaml
    interval: 3600
    proxy: DIRECT
    size-limit: 0
    header:
      User-Agent:
      - "concord"
      Authorization:
      - 'token 1231231'
    dialer-proxy: proxy
    age-secret-key: AGE-SECRET-KEY-1ZTQLLN0A4U3ZTT3DCZKYN0CGZEZQLWX2DFTXUWMT4ZHR0N2UG6LSW9NT0N
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300
      timeout: 5000
      lazy: true
      expected-status: 204
    override:
      tfo: false
      mptcp: false
      udp: true
      udp-over-tcp: false
      down: "50 Mbps"
      up: "10 Mbps"
      skip-cert-verify: true
      name-cert-verify: example.com
      dialer-proxy: proxy
      interface-name: tailscale0
      routing-mark: 233
      ip-version: ipv4-prefer
      additional-prefix: "provider1 prefix |"
      additional-suffix: "| provider1 suffix"
      proxy-name:
      - pattern: "IPLC-(.*?)倍"
        target: "iplc x $1"
    filter: "(?i)港|hk|hongkong|hong kong"
    exclude-filter: "xxx"
    exclude-type: "ss|http"
    payload:
      - name: "ss1"
        type: ss
        server: server
        port: 443
        cipher: chacha20-ietf-poly1305
        password: "password"
```

## name

Обязательно. Имя ключа под `proxy-providers`, например `provider1`. Имена не должны повторяться, зарезервированное имя `default` использовать нельзя.


## type

Обязательно. Задаёт источник узлов: `http`, `file` или `inline`.

* `http` скачивает по `url` и кэширует содержимое в `path`.
* `file` читает локальный файл, указанный в `path`, и перезагружает его при каждом изменении файла.
* `inline` записывает узлы напрямую в `payload`.

## url

Обязательно при `type: http`; адрес, по которому скачивается содержимое подписки.

## path

Обязательно при `type: file` — путь к читаемому файлу; необязательно при `type: http` — путь кэша скачанного содержимого, при отсутствии используется `proxies/<MD5 от url>` в домашнем каталоге. Путь должен находиться внутри домашнего каталога, не проходить через символическую ссылку и не находиться внутри `etag-cache/`.

## interval

Имеет смысл только для `type: http`; интервал планового обновления в секундах. При `0` или отсутствии поля плановых обновлений нет, и неудачная первая загрузка не повторяется; при положительном числе неудачная первая загрузка повторяется непрерывно до успеха.

Обновление `type: http` использует ETag-условные запросы, управляемые [`etag-support`](../general.md#etag-support) (включён по умолчанию).

## proxy

При `type: http` скачивание и обновление выполняются через указанный узел или группу прокси.

## size-limit

При `type: http` ограничивает максимальное число байт скачанного содержимого. Положительное число используется как предел; `0`, отрицательное число или отсутствие поля означает предел 64 MiB.

## header

Пользовательские заголовки HTTP-запроса, добавляемые при `type: http`. Каждому имени заголовка соответствует список строк; можно также задать одну строку.

## dialer-proxy

Задаёт [dialer-proxy](../proxies/index.md#dialer-proxy) для каждого узла провайдера, чтобы они подключались через указанный исходящий прокси. Если одновременно записан `override.dialer-proxy`, действует значение из `override`.

## age-secret-key

Когда содержимое провайдера зашифровано age, укажите здесь приватный ключ расшифровки. Зашифрованное содержимое должно быть в формате ASCII armor [age-encryption.org/v1](https://age-encryption.org/v1), а приватный ключ — x25519 `AGE-SECRET-KEY-1...`; постквантовые ключи, начинающиеся с `AGE-SECRET-KEY-PQ-`, сейчас не поддерживаются.

## health-check

Выполняет проверку здоровья (тест задержки) узлов провайдера.

### health-check.enable

Включать ли проверку здоровья. По умолчанию `false`; при отключении периодические проверки не выполняются.

### health-check.url

Адрес, используемый для проверки здоровья. Заполняется при включении; если оставить пустым, периодические проверки не выполняются.

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

Интервал периодической проверки после включения, в секундах. `0` или отсутствие поля означает `300`.

### health-check.timeout

Тайм-аут каждой проверки здоровья в миллисекундах. При `0` или отсутствии поля используется тайм-аут теста задержки хоста, а если хост его не задал — `5000`.

### health-check.lazy

По умолчанию `true`. При включении первый тест при запуске всё равно выполняется; далее проверка по интервалу выполняется только тогда, когда узлы провайдера недавно использовались.

### health-check.expected-status

Смысл тот же, что у [expected-status](../proxy-groups/index.md#expected-status) на странице групп прокси.

## override

Переопределяет поля каждого узла провайдера; незаписанные поля сохраняют исходные значения узла. Поддерживаются следующие поля:

### override.additional-prefix

Добавляет фиксированный префикс к именам узлов.

### override.additional-suffix

Добавляет фиксированный суффикс к именам узлов.

### override.proxy-name

Переименовывает узлы по регулярному выражению. Правила в списке выполняются по одному в порядке следования; каждый элемент должен задавать `pattern` (регулярное выражение для сопоставления) и `target` (текст замены). В тексте замены можно использовать ссылки на группы захвата, такие как `$1` и `${1}`; если за ссылкой следуют буква, цифра или подчёркивание, она записывается как `${1}`. Переименование происходит до добавления `additional-prefix` / `additional-suffix`.

### override.tfo

Переопределяет переключатель [tfo](../proxies/index.md#tfo) узла.

### override.mptcp

Переопределяет переключатель [mptcp](../proxies/index.md#mptcp) узла.

### override.udp

Переопределяет переключатель [udp](../proxies/index.md#udp) узла.

### override.udp-over-tcp

Переопределяет переключатель [udp-over-tcp](../proxies/ss.md#udp-over-tcp) узла Shadowsocks.

### override.up

Переопределяет полосу [up](../proxies/hysteria2.md#up) узла Hysteria / Hysteria2.

### override.down

Переопределяет полосу [down](../proxies/hysteria2.md#down) узла Hysteria / Hysteria2.

### override.skip-cert-verify

Переопределяет параметр [skip-cert-verify](../proxies/tls.md#skip-cert-verify) узла.

### override.name-cert-verify

Переопределяет параметр [name-cert-verify](../proxies/tls.md#name-cert-verify) узла.

### override.dialer-proxy

Переопределяет параметр [dialer-proxy](../proxies/index.md#dialer-proxy) узла.

### override.interface-name

Переопределяет параметр [interface-name](../proxies/index.md#interface-name) узла.

### override.routing-mark

Переопределяет параметр [routing-mark](../proxies/index.md#routing-mark) узла.

### override.ip-version

Переопределяет параметр [ip-version](../proxies/index.md#ip-version) узла.

## filter

Отбирает узлы по имени; допустимы ключевые слова или регулярные выражения, несколько регулярных выражений разделяются обратными кавычками.

Каждый сегмент обрабатывается в исходном порядке провайдера, а при сопоставлении используется имя узла на текущий момент; внутри одного сегмента одно и то же имя выводится только один раз. Поскольку `override` переименовывает узлы на месте, последующий сегмент может совпасть с новым именем после переименования, поэтому тот же исходный узел выводится и переименовывается ещё раз, и в итоговом списке могут появиться несколько копий.

Регулярные выражения в `filter`, `exclude-filter` и `override.proxy-name` сопоставляются по семантике Rust `regex`; синтаксис, свойственный только `.NET` (например, параметр `(?n)` или управляющая escape-последовательность `\cA`), не поддерживается, и такая запись приводит к ошибке загрузки конфигурации.

## exclude-filter

Исключает узлы по имени; допустимы ключевые слова или регулярные выражения, несколько регулярных выражений разделяются обратными кавычками; узел исключается при совпадении с любым сегментом.

## exclude-type

Исключает узлы по типу; несколько типов разделяются символом `|`. Сравнивается значение `type` из файла конфигурации (например, `ss`, `vmess`) без учёта регистра.

## payload

Список узлов. При `type: inline` это всё содержимое провайдера; при `type: http` или `file` это запасные узлы, используемые вместо содержимого до первой успешной загрузки содержимого провайдера.
