# dialer-proxy

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... остальные поля узла

- name: "ss2"
  # ... остальные поля узла

proxy-groups:
- name: dialer
  type: select
  proxies:
  - ss2

rules:
  - MATCH,ss1
```

Задаёт, что текущая запись `proxies` устанавливает сетевое соединение через `dialer-proxy`. Значением может быть `name` [группы прокси](../proxy-groups/index.md) / [исходящего прокси](../proxies/index.md).

В примере выше ss1 устанавливает соединение через ss2.

При проксировании через ss1 образуется цепочка прокси: `ядро ---ss1--> обёртка ss2 ===ss2==> сервер ss2 ---ss1--> сервер ss1 --> цель`

Итоговый результат:

  * Когда браузер посещает сайт проверки IP, показывается только IP ss1 (то есть целевой сайт не знает о существовании ss2)
  * Снаружи ядро выглядит как обращающееся только к ss2 (то есть ваш широкополосный провайдер не знает о существовании ss1)
  * Только сервер ss2 знает об обращении к ss1 (сервер ss2 знает только об обращении к ss1 и не знает, какой целевой сайт посещается)

## Типичные примеры

### Ретрансляция собственного выхода VPS через подписочный узел

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... остальные поля узла

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"

proxy-groups:
- name: dialer
  type: select
  use:
  - provider1

rules:
  - MATCH,ss1
```

Здесь адрес подписки заполняется в provider1, а узел, развёрнутый на вашем собственном VPS, — в ss1. При просмотре в браузере показывается IP ss1.

!!! note
    Без особой необходимости не выбирайте для узла, развёрнутого на ретранслируемом выходе VPS, протоколы типа UDP, такие как hy2/tuic/wg, а также протоколы с маскировкой TLS, такие как reality/shadowtls: ваш подписочный узел может некорректно пропускать эти протоколы. Здесь рекомендуется самый простой протокол ss AEAD или vmess.

### Подключение к подписочным узлам через конкретный socks

```{.yaml linenums="1"}
proxies:
- { name: "socks1", type: "socks5" }

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"
    override:
      dialer-proxy: socks1

proxy-groups:
- name: select1
  type: select
  use:
  - provider1

rules:
  - MATCH,select1
```

Этот пример применим, когда доступ во внешнюю сеть возможен только через конкретный socks (например, среда с изоляцией внутренней и внешней сети). Конфигурация socks, предоставленная средой, заполняется в socks1, адрес подписки — в provider1; при просмотре в браузере показывается IP узла из подписки.

!!! note
    Здесь показана только конфигурация, связанная с dialer-proxy; может понадобиться дополнительная конфигурация, чтобы процессы загрузки подписки, разрешения DNS и т. п. также шли через этот socks.

## Запись многохоповой цепочки

proxy-group напрямую не поддерживает dialer-proxy; многохоповая цепочка образуется заданием `dialer-proxy` узлу следующего хопа.

### Цепочка с несколькими select

Чтобы образовать двуххоповую цепочку «сначала через select1, затем через select2», определите узлы второго хопа в proxy-provider. Через override задайте `dialer-proxy` всем proxy этого provider, указав на группу первого хопа:

```{.yaml linenums="1"}
proxies:
  - { name: "proxy1", type: "socks5" }
  - { name: "proxy2", type: "socks5" }
proxy-groups:
  - { name: "select1", type: select, proxies: ["proxy1", "proxy2"] }
  - { name: "select2", type: select, use: ["provider1"] }
proxy-providers:
  provider1:
    type: inline
    override:
      dialer-proxy: select1
    payload:
      - { name: "proxy3", type: "socks5" }
      - { name: "proxy4", type: "socks5" }
rules:
  - MATCH,select2
```

!!! note
    Узел `hysteria2` с включённым `realm-opts` не может одновременно иметь заданный `dialer-proxy`; UDP-транспорту `mieru` нельзя задавать `dialer-proxy`.
