# Провайдеры прокси

Загружает узлы из файла, по HTTP-адресу или из `payload` для подключения в [группах прокси](../proxy-groups/index.md) через `use` или `include-all`. Содержимое файла см. в разделе [Содержимое файла](content.md).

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

Обязательно. Имя ключа под `proxy-providers`, например `provider1`. Не должно повторяться и не должно быть `default`.


## type

Обязательно. Тип источника провайдера: `http` / `file` / `inline`.

* `http` скачивает по `url` и кэширует в `path`.
* `file` читает из локального файла `path` и автоматически перезагружается при изменении файла.
* У `inline` узлы записываются прямо в `payload`.

## url

Обязательно при `type: http`, адрес для скачивания.

## path

Обязательно при `type: file` — путь к файлу. При `type: http` необязательно — путь кэша скачанного содержимого; если не указан, используется `proxies/<MD5 от URL>` в домашнем каталоге.

Путь должен находиться внутри домашнего каталога (указывается параметром запуска `-d`) и не должен проходить через символическую ссылку.

## interval

Интервал периодического обновления при `type: http`, в секундах. `0` или отсутствие поля означает отсутствие периодических обновлений и отсутствие повторов при неудачной первой загрузке; при положительном значении неудачная первая загрузка повторяется до успеха.

## proxy

При `type: http` скачивание и обновление выполняются через указанный узел или группу прокси.

## size-limit

При `type: http` ограничивает максимальный размер скачиваемого содержимого в байтах. Положительное число — предел; `0`, отрицательное число или отсутствие поля означает предел 64 MiB.

## header

Пользовательские заголовки HTTP-запроса при `type: http`, значения — списки строк.

## dialer-proxy

Задаёт [dialer-proxy](../proxies/index.md#dialer-proxy) для каждого узла провайдера, набор выполняется через указанный исходящий прокси. При одновременном заполнении `override.dialer-proxy` действует значение из `override`.

## age-secret-key

Приватный ключ расшифровки, указываемый, если содержимое зашифровано age. Зашифрованное содержимое имеет формат ASCII armor [age-encryption.org/v1](https://age-encryption.org/v1).

Приватный ключ — x25519 типа `AGE-SECRET-KEY-1...`.

## health-check

Проверка здоровья (health check, тест задержки).

### health-check.enable

Включена ли проверка, по умолчанию `false`. При отключении периодические проверки не выполняются.

### health-check.url

Адрес проверки здоровья, заполняется при включении. Если не указан, периодические проверки не выполняются.

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

Интервал проверки здоровья в секундах. При включённой проверке `0` или отсутствие поля означает `300`.

### health-check.timeout

Тайм-аут проверки здоровья в миллисекундах. `0` или отсутствие поля означает тайм-аут теста задержки хоста, а если хост его не задал — `5000`.

### health-check.lazy

Ленивый режим, по умолчанию `true`: пока узлы провайдера не используются, проверки не выполняются.

### health-check.expected-status

См. [expected-status](../proxy-groups/index.md#expected-status).

## override

Переопределяет содержимое каждого узла провайдера. Незаполненные поля сохраняют исходные значения узла. Поддерживаются следующие поля:

### override.additional-prefix

Добавляет фиксированный префикс к именам узлов.

### override.additional-suffix

Добавляет фиксированный суффикс к именам узлов.

### override.proxy-name

Выполняет замену по регулярному выражению в именах узлов, по очереди в указанном порядке. `pattern` и `target` обязательны — регулярное выражение для поиска и цель замены, можно ссылаться на группы захвата через `$1` и т. п.

Замена выполняется до добавления `additional-prefix` / `additional-suffix`.

### override.tfo

См. [tfo](../proxies/index.md#tfo).

### override.mptcp

См. [mptcp](../proxies/index.md#mptcp).

### override.udp

См. [udp](../proxies/index.md#udp).

### override.udp-over-tcp

См. [udp-over-tcp](../proxies/ss.md#udp-over-tcp) (Shadowsocks).

### override.up/down

См. [up / down](../proxies/hysteria2.md#updown) (Hysteria / Hysteria2).

### override.skip-cert-verify

См. [skip-cert-verify](../proxies/tls.md#skip-cert-verify).

### override.name-cert-verify

См. [name-cert-verify](../proxies/tls.md#name-cert-verify).

### override.dialer-proxy

См. [dialer-proxy](../proxies/index.md#dialer-proxy).

### override.interface-name

См. [interface-name](../proxies/index.md#interface-name).

### override.routing-mark

См. [routing-mark](../proxies/index.md#routing-mark).

### override.ip-version

См. [ip-version](../proxies/index.md#ip-version).

## filter

Отбирает узлы, чьё имя соответствует ключевому слову или регулярному выражению. Несколько регулярных выражений можно разделять символом `` ` ``.

Узлы выводятся сгруппированными в порядке сегментов, каждый узел встречается только один раз; после переименования через `override` следующий сегмент может снова совпасть с ним по новому имени, выведя и переименовав его ещё раз.

## exclude-filter

Исключает узлы, чьё имя соответствует ключевому слову или регулярному выражению; запись та же, что у `filter`, несколько регулярных выражений можно разделять символом `` ` ``.

## exclude-type

Исключает узлы по типу, несколько типов разделяются символом `|`. Сравнивается значение `type` из файла конфигурации (например, `ss`, `vmess`) без учёта регистра.

## payload

Список узлов. При `type: inline` это содержимое провайдера. При `type: http` / `file` это запасные узлы, используемые до первой успешной загрузки содержимого провайдера.
